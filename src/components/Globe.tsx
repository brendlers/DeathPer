import { geoContains, geoDistance, geoGraticule10, geoOrthographic, geoPath } from "d3-geo"
import type { Feature, Geometry } from "geojson"
import { MinusIcon, PauseIcon, PlayIcon, PlusIcon } from "lucide-react"
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import type { MarkerShape } from "@/data/mines"
import { COUNTRIES, type LonLat } from "@/lib/geo"
import { cn } from "@/lib/utils"

/** Ein Punkt auf dem Globus: Ort, Abbaugebiet oder Tiervorkommen. */
export interface GlobePoint {
  id: string
  lon: number
  lat: number
  /** Radius in Pixeln (ohne Hervorhebung) */
  r: number
  /** CSS-Farbe */
  color: string
  shape?: MarkerShape
  /** Nur Umriss zeichnen (z. B. stillgelegt oder historisch) */
  hollow?: boolean
  /** Zeichenreihenfolge: höhere Werte liegen oben */
  z?: number
  /** Text für Screenreader */
  label: string
  tooltip: ReactNode
}

/** Marker-Form um den Ursprung; dieselbe Form erscheint in Legenden und Listen. */
export function MarkerGlyph({
  shape = "circle",
  r,
  ...rest
}: { shape?: MarkerShape; r: number } & React.SVGProps<SVGElement>) {
  const props = rest as React.SVGProps<SVGCircleElement & SVGRectElement & SVGPolygonElement>
  switch (shape) {
    case "square": {
      const s = r * 0.9
      return <rect x={-s} y={-s} width={2 * s} height={2 * s} rx={1} {...props} />
    }
    case "diamond": {
      const s = r * 1.25
      return <polygon points={`0,${-s} ${s},0 0,${s} ${-s},0`} {...props} />
    }
    case "triangle": {
      const s = r * 1.3
      return <polygon points={`0,${-s} ${s * 0.9},${s * 0.6} ${-s * 0.9},${s * 0.6}`} {...props} />
    }
    case "cross": {
      const s = r * 1.2
      const t = s * 0.4
      return (
        <polygon
          points={`${-t},${-s} ${t},${-s} ${t},${-t} ${s},${-t} ${s},${t} ${t},${t} ${t},${s} ${-t},${s} ${-t},${t} ${-s},${t} ${-s},${-t} ${-t},${-t}`}
          {...props}
        />
      )
    }
    default:
      return <circle r={r} {...props} />
  }
}

/** Kleines Markersymbol außerhalb des Globus (Legenden, Listen, Filter). */
export function MarkerSwatch({
  shape,
  color,
  hollow,
  size = 12,
  className,
}: {
  shape?: MarkerShape
  color: string
  hollow?: boolean
  size?: number
  className?: string
}) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="-8 -8 16 16"
      className={cn("inline-block shrink-0", className)}
    >
      <MarkerGlyph
        shape={shape}
        r={5}
        fill={hollow ? "var(--background)" : color}
        stroke={hollow ? color : "var(--foreground)"}
        strokeOpacity={hollow ? 1 : 0.2}
        strokeWidth={hollow ? 2 : 1}
      />
    </svg>
  )
}

const GRATICULE = geoGraticule10()
const SPHERE = { type: "Sphere" } as const

type Rotation = [number, number]

/** Farbslot einer Länderkategorie: 1–3 Farbe, 4 Schraffur. */
export type RegionSlot = 1 | 2 | 3 | 4

function regionFill(slot: RegionSlot): string {
  return slot === 4 ? "url(#region-hatch)" : `var(--region-${slot})`
}

export interface CountryLayer {
  slots: Map<string, RegionSlot>
  selectedId: string | null
  hoverId: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
  /** Zeilen für den Tooltip, null = Land ohne Daten. */
  describe: (id: string) => { title: string; subtitle: string } | null
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const clampLat = (v: number) => Math.max(-85, Math.min(85, v))

export function Globe({
  points,
  selectedId,
  highlightCountryIds,
  hoverId,
  onHover,
  onSelect,
  focus,
  countryLayer,
  legend,
  ariaLabel,
}: {
  points: GlobePoint[]
  selectedId: string | null
  /** Länder, die ohne Länderebene hervorgehoben werden (z. B. Land des ausgewählten Orts) */
  highlightCountryIds?: string[]
  hoverId: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
  /** Punkt, zu dem der Globus dreht (ausgewählter Ort oder ausgewähltes Land). */
  focus: LonLat | null
  countryLayer?: CountryLayer
  legend: ReactNode
  ariaLabel?: string
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState(560)
  const [rotation, setRotation] = useState<Rotation>([-20, -20])
  const rotationRef = useRef<Rotation>(rotation)
  const [zoom, setZoom] = useState(1)
  const [spinning, setSpinning] = useState(() => !prefersReducedMotion())
  const [pointer, setPointer] = useState<[number, number] | null>(null)
  const drag = useRef<{ x: number; y: number; rot: Rotation; moved: boolean } | null>(null)
  const flight = useRef<number | null>(null)

  useEffect(() => {
    rotationRef.current = rotation
  }, [rotation])

  // Größe an den Container anpassen
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setSize(Math.floor(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Nur drehen, solange der Globus im Bild ist: jede Drehung rendert das ganze SVG neu
  const [onScreen, setOnScreen] = useState(true)
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Langsame Eigendrehung
  useEffect(() => {
    if (!spinning || !onScreen) return
    let raf = 0
    let last = performance.now()
    const tick = (t: number) => {
      const dt = t - last
      last = t
      setRotation(([l, p]) => [l + dt * 0.006, p])
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [spinning, onScreen])

  // Zum Fokuspunkt drehen
  const focusLon = focus?.[0]
  const focusLat = focus?.[1]
  useEffect(() => {
    if (focusLon === undefined || focusLat === undefined) return
    if (flight.current) cancelAnimationFrame(flight.current)
    const from = rotationRef.current
    const target: Rotation = [-focusLon, clampLat(-focusLat)]
    const dLon = ((((target[0] - from[0]) % 360) + 540) % 360) - 180
    const dLat = target[1] - from[1]
    const start = performance.now()
    const duration = prefersReducedMotion() ? 0 : 900
    const step = (t: number) => {
      setSpinning(false)
      const k = duration ? easeInOut(Math.min(1, (t - start) / duration)) : 1
      setRotation([from[0] + dLon * k, from[1] + dLat * k])
      if (k < 1) flight.current = requestAnimationFrame(step)
    }
    flight.current = requestAnimationFrame(step)
    return () => {
      if (flight.current) cancelAnimationFrame(flight.current)
    }
  }, [focusLon, focusLat])

  const radius = (size / 2 - 4) * zoom
  const { path, project } = useMemo(() => {
    const projection = geoOrthographic()
      .translate([size / 2, size / 2])
      .scale(radius)
      .rotate([rotation[0], rotation[1], 0])
      .clipAngle(90)
      .precision(0.5)
    return { path: geoPath(projection), project: projection }
  }, [size, radius, rotation])

  const center: [number, number] = [-rotation[0], -rotation[1]]
  const highlighted = new Set(highlightCountryIds ?? [])

  const markers = points
    .filter((p) => geoDistance([p.lon, p.lat], center) < Math.PI / 2 - 0.03)
    .map((p) => {
      const [x, y] = project([p.lon, p.lat]) ?? [0, 0]
      return { p, x, y, r: p.r }
    })
    // Ausgewählter und überfahrener Punkt zuletzt, damit sie oben liegen
    .sort(
      (a, b) =>
        (a.p.z ?? 0) - (b.p.z ?? 0) ||
        Number(a.p.id === selectedId || a.p.id === hoverId) -
          Number(b.p.id === selectedId || b.p.id === hoverId)
    )

  const hovered = markers.find((m) => m.p.id === hoverId)
  const hoveredCountry =
    countryLayer?.hoverId && pointer ? countryLayer.describe(countryLayer.hoverId) : null

  function countryFill(f: Feature<Geometry, { name: string }>): string {
    const id = String(f.id)
    if (countryLayer) {
      const slot = countryLayer.slots.get(id)
      return slot ? regionFill(slot) : "var(--globe-land)"
    }
    return highlighted.has(id)
      ? "color-mix(in oklch, var(--sev-4) 45%, var(--globe-land))"
      : "var(--globe-land)"
  }

  /** Land unter einem Bildschirmpunkt, über die Umkehrprojektion. */
  function countryAt(clientX: number, clientY: number): string | null {
    const svg = wrapRef.current?.querySelector("svg")
    if (!svg) return null
    const rect = svg.getBoundingClientRect()
    const lonLat = project.invert?.([clientX - rect.left, clientY - rect.top])
    if (!lonLat || geoDistance(lonLat, center) > Math.PI / 2) return null
    const hit = COUNTRIES.features.find((f) => geoContains(f, lonLat))
    return hit ? String(hit.id) : null
  }

  function onPointerDown(e: React.PointerEvent<SVGSVGElement>) {
    e.currentTarget.setPointerCapture(e.pointerId)
    if (flight.current) cancelAnimationFrame(flight.current)
    setSpinning(false)
    drag.current = { x: e.clientX, y: e.clientY, rot: rotation, moved: false }
  }

  function onPointerMove(e: React.PointerEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    setPointer([e.clientX - rect.left, e.clientY - rect.top])
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true
    const k = 180 / (Math.PI * radius)
    setRotation([d.rot[0] + dx * k, clampLat(d.rot[1] - dy * k)])
  }

  function onPointerUp(e: React.PointerEvent<SVGSVGElement>) {
    if (countryLayer && drag.current && !drag.current.moved) {
      const id = countryAt(e.clientX, e.clientY)
      if (id && countryLayer.slots.has(id)) countryLayer.onSelect(id)
    }
    // Klick-Unterdrückung nach dem Ziehen erst nach dem Click-Event zurücksetzen
    setTimeout(() => (drag.current = null), 0)
  }

  function select(id: string) {
    if (drag.current?.moved) return
    onSelect(id)
  }

  return (
    <div ref={wrapRef} className="relative mx-auto aspect-square w-full min-w-0 max-w-180">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="block max-w-full cursor-grab touch-none select-none active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={() => setPointer(null)}
        role="img"
        aria-label={
          ariaLabel ??
          (countryLayer
            ? "Globus mit eingefärbten Ländern. Ziehen zum Drehen, Land anklicken für Details."
            : "Globus mit gefährlichen Orten. Ziehen zum Drehen.")
        }
      >
        <defs>
          <pattern
            id="region-hatch"
            patternUnits="userSpaceOnUse"
            width={6}
            height={6}
            patternTransform="rotate(45)"
          >
            <rect width={6} height={6} fill="var(--globe-land)" />
            <line x1={0} y1={0} x2={0} y2={6} stroke="var(--region-hatch)" strokeWidth={2.5} />
          </pattern>
        </defs>
        <path d={path(SPHERE) ?? ""} fill="var(--globe-ocean)" stroke="var(--border)" />
        <path
          d={path(GRATICULE) ?? ""}
          fill="none"
          stroke="var(--foreground)"
          strokeOpacity={0.06}
        />
        <g>
          {COUNTRIES.features.map((f, i) => {
            const id = String(f.id)
            const active = countryLayer?.slots.has(id)
            return (
              <path
                key={f.id ?? i}
                d={path(f) ?? ""}
                fill={countryFill(f)}
                stroke="var(--globe-ocean)"
                strokeWidth={0.5}
                className={cn(active && "cursor-pointer")}
                onPointerEnter={countryLayer ? () => countryLayer.onHover(active ? id : null) : undefined}
                onPointerLeave={countryLayer ? () => countryLayer.onHover(null) : undefined}
              />
            )
          })}
        </g>

        {/* Umriss für ausgewähltes und überfahrenes Land obenauf, damit er nicht verdeckt wird */}
        {countryLayer &&
          [countryLayer.hoverId, countryLayer.selectedId]
            .filter((id, i, arr): id is string => !!id && arr.indexOf(id) === i)
            .map((id) => {
              const f = COUNTRIES.features.find((c) => String(c.id) === id)
              if (!f) return null
              const isSel = id === countryLayer.selectedId
              return (
                <path
                  key={`outline-${id}`}
                  d={path(f) ?? ""}
                  fill="none"
                  stroke="var(--foreground)"
                  strokeWidth={isSel ? 2 : 1}
                  strokeOpacity={isSel ? 1 : 0.6}
                  pointerEvents="none"
                />
              )
            })}

        {markers.map(({ p, x, y, r }) => {
          const isSel = selectedId === p.id
          const isHover = hoverId === p.id
          const size = isSel || isHover ? r + 2 : r
          return (
            <g
              key={p.id}
              transform={`translate(${x},${y})`}
              role="button"
              tabIndex={0}
              aria-label={p.label}
              className="cursor-pointer outline-none"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => select(p.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  onSelect(p.id)
                }
              }}
              onPointerEnter={() => onHover(p.id)}
              onPointerLeave={() => onHover(null)}
              onFocus={() => onHover(p.id)}
              onBlur={() => onHover(null)}
            >
              {isSel && (
                <circle
                  r={r + 4}
                  fill="none"
                  stroke={p.color}
                  strokeWidth={2}
                  className="origin-center animate-ping transform-fill"
                />
              )}
              <circle r={r + 8} fill="transparent" />
              <MarkerGlyph
                shape={p.shape}
                r={size}
                fill={p.hollow ? "var(--globe-ocean)" : p.color}
                stroke={isSel ? "var(--foreground)" : p.hollow ? p.color : "var(--globe-ocean)"}
                strokeWidth={p.hollow ? 2.5 : 2}
              />
            </g>
          )
        })}
      </svg>

      {hovered && (
        <div
          className="pointer-events-none absolute z-10 w-max max-w-56 -translate-x-1/2 rounded-lg border bg-popover px-3 py-2 text-xs shadow-md"
          style={{ left: hovered.x, top: hovered.y + hovered.r + 10 }}
        >
          {hovered.p.tooltip}
        </div>
      )}

      {hoveredCountry && pointer && (
        <div
          className="pointer-events-none absolute z-10 w-max max-w-60 -translate-x-1/2 rounded-lg border bg-popover px-3 py-2 text-xs shadow-md"
          style={{ left: pointer[0], top: pointer[1] + 18 }}
        >
          <p className="font-medium">{hoveredCountry.title}</p>
          <p className="text-muted-foreground">{hoveredCountry.subtitle}</p>
        </div>
      )}

      <div className="absolute right-2 bottom-2 flex gap-1">
        <Button
          variant="outline"
          size="icon-sm"
          onClick={() => setSpinning((s) => !s)}
          aria-label={spinning ? "Drehung anhalten" : "Globus drehen"}
        >
          {spinning ? <PauseIcon /> : <PlayIcon />}
        </Button>
        <Button
          variant="outline"
          size="icon-sm"
          onClick={() => setZoom((z) => Math.max(1, z / 1.4))}
          disabled={zoom <= 1}
          aria-label="Herauszoomen"
        >
          <MinusIcon />
        </Button>
        <Button
          variant="outline"
          size="icon-sm"
          onClick={() => setZoom((z) => Math.min(5, z * 1.4))}
          disabled={zoom >= 5}
          aria-label="Hineinzoomen"
        >
          <PlusIcon />
        </Button>
      </div>

      <div className="absolute bottom-2 left-2 hidden sm:block">{legend}</div>
    </div>
  )
}

export function SeverityLegend({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-lg border bg-background/80 px-2.5 py-1.5 text-xs backdrop-blur", className)}>
      <p className="mb-1 text-muted-foreground">Gefahrenstufe</p>
      <ul className="flex items-end gap-2">
        {([1, 2, 3, 4, 5] as const).map((s) => (
          <li key={s} className="flex flex-col items-center gap-0.5">
            <span
              className="rounded-full"
              style={{
                width: (3 + s * 1.4) * 2,
                height: (3 + s * 1.4) * 2,
                background: `var(--sev-${s})`,
              }}
            />
            <span className="tabular-nums">{s}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Farbfeld einer Länderkategorie, auch außerhalb des SVG (Legende, Listen). */
export function RegionSwatch({ slot, className }: { slot: RegionSlot; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-block size-3 shrink-0 rounded-[3px] border border-foreground/15", className)}
      style={
        slot === 4
          ? {
              background:
                "repeating-linear-gradient(45deg, var(--region-hatch) 0 1.5px, var(--globe-land) 1.5px 4px)",
            }
          : { background: `var(--region-${slot})` }
      }
    />
  )
}
