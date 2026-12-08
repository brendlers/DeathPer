import { useEffect, useRef } from "react"
import { renderSkull, type SkullPose } from "@/lib/skull"
import { cn } from "@/lib/utils"

/** Obergrenze für Zeichenzellen pro Bild, damit das Rendern unter ~25 ms bleibt. */
const MAX_CELLS = 5200
const FRAME_MS = 1000 / 30

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Animierter ASCII-Totenkopf. Der Kopf dreht sich zum Mauszeiger, die Augen glühen,
 * je näher der Zeiger kommt; ein Klick lässt den Kiefer klappern.
 */
export function AsciiSkull({ className, rows = 96 }: { className?: string; rows?: number }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLPreElement>(null)
  const eyesRef = useRef<HTMLPreElement>(null)
  const chatterUntil = useRef(0)

  useEffect(() => {
    const wrap = wrapRef.current
    const textEl = textRef.current
    const eyesEl = eyesRef.current
    if (!wrap || !textEl || !eyesEl) return

    const reduced = prefersReducedMotion()
    let cols = 80
    let rowCount = rows
    let charAspect = 0.6

    // Raster an die Größe anpassen: Zeilenzahl fest, Schriftgröße folgt der Höhe
    function layout() {
      const { width, height } = wrap!.getBoundingClientRect()
      if (!width || !height) return
      const probe = document.createElement("span")
      probe.textContent = "M".repeat(20)
      probe.style.cssText = "position:absolute;visibility:hidden;font-size:100px;line-height:1"
      textEl!.appendChild(probe)
      charAspect = probe.getBoundingClientRect().width / 20 / 100 || 0.6
      probe.remove()

      rowCount = Math.max(24, Math.min(rows, Math.floor(height / 11)))
      let fontSize = height / rowCount
      cols = Math.floor(width / (fontSize * charAspect))
      if (cols * rowCount > MAX_CELLS) {
        // Weniger Zellen: Schrift größer, Zeilen weniger
        const k = Math.sqrt(MAX_CELLS / (cols * rowCount))
        rowCount = Math.floor(rowCount * k)
        fontSize = height / rowCount
        cols = Math.floor(width / (fontSize * charAspect))
      }
      for (const el of [textEl!, eyesEl!]) {
        el.style.fontSize = `${fontSize}px`
        el.style.lineHeight = `${fontSize}px`
      }
      dirty = true
    }

    // Zeiger relativ zur Mitte des Schädels, −1…1 (auch außerhalb des Elements)
    const pointer = { x: 0, y: 0, active: false, last: 0 }
    function onMove(e: PointerEvent) {
      const r = wrap!.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height * 0.45
      pointer.x = Math.max(-1.5, Math.min(1.5, (e.clientX - cx) / (r.width * 0.6)))
      pointer.y = Math.max(-1.5, Math.min(1.5, (e.clientY - cy) / (r.height * 0.6)))
      pointer.active = true
      pointer.last = performance.now()
      dirty = true
    }
    function onLeave() {
      pointer.active = false
    }

    const pose: SkullPose = { yaw: 0, pitch: 0, roll: 0, jaw: 0, glow: 0.35, look: [0, 0] }
    let velYaw = 0
    let velPitch = 0
    let dirty = true

    function draw() {
      const frame = renderSkull(cols, rowCount, charAspect, pose)
      textEl!.textContent = frame.text
      eyesEl!.textContent = frame.eyes
    }

    function step(now: number, dt: number) {
      const idle = !pointer.active || now - pointer.last > 3500
      const t = now / 1000
      // Ziel: zum Zeiger schauen, sonst langsam pendeln
      const targetYaw = idle ? Math.sin(t * 0.35) * 0.45 : pointer.x * 0.75
      const targetPitch = idle ? Math.sin(t * 0.23) * 0.12 : -pointer.y * 0.45
      // Gedämpfte Feder, damit der Kopf nachschwingt
      const k = 28
      const damp = 9
      velYaw += ((targetYaw - pose.yaw) * k - velYaw * damp) * dt
      velPitch += ((targetPitch - pose.pitch) * k - velPitch * damp) * dt
      pose.yaw += velYaw * dt
      pose.pitch += velPitch * dt
      pose.roll = Math.max(-0.25, Math.min(0.25, -velYaw * 0.06))

      // Augen: Grundglühen, das pulsiert, stärker bei Nähe des Zeigers
      const dist = Math.hypot(pointer.x, pointer.y)
      const near = pointer.active && !idle ? Math.max(0, 1 - dist / 0.9) : 0
      const targetGlow = 0.35 + 0.12 * Math.sin(t * 2.2) + near * 0.65
      pose.glow += (Math.min(1, targetGlow) - pose.glow) * Math.min(1, dt * 6)
      pose.look = idle ? [0, 0] : [pointer.x - pose.yaw, -pointer.y - pose.pitch]

      // Kiefer: Klappern nach Klick, sonst ab und zu ein leichtes Öffnen
      const chatter = now < chatterUntil.current
      const targetJaw = chatter
        ? 0.5 + 0.5 * Math.sin(now / 45)
        : Math.max(0, Math.sin(t * 0.9) - 0.85) * 3 + near * 0.15
      pose.jaw += (targetJaw - pose.jaw) * Math.min(1, dt * (chatter ? 30 : 8))
    }

    const ro = new ResizeObserver(layout)
    ro.observe(wrap)
    layout()

    if (reduced) {
      // Ohne Bewegung: nur bei Zeigerbewegung neu zeichnen, ohne Nachschwingen
      const onMoveStatic = (e: PointerEvent) => {
        onMove(e)
        pose.yaw = pointer.x * 0.6
        pose.pitch = -pointer.y * 0.35
        pose.glow = Math.max(0.3, 1 - Math.hypot(pointer.x, pointer.y))
        draw()
      }
      draw()
      window.addEventListener("pointermove", onMoveStatic, { passive: true })
      const ro2 = new ResizeObserver(() => draw())
      ro2.observe(wrap)
      return () => {
        ro.disconnect()
        ro2.disconnect()
        window.removeEventListener("pointermove", onMoveStatic)
      }
    }

    // Nur animieren, solange der Schädel sichtbar ist
    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(wrap)

    let raf = 0
    let last = performance.now()
    let acc = 0
    function tick(now: number) {
      raf = 0
      if (!visible) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      step(now, dt)
      acc += dt * 1000
      if (acc >= FRAME_MS || dirty) {
        acc = 0
        dirty = false
        draw()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener("pointermove", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
    }
  }, [rows])

  return (
    <div
      ref={wrapRef}
      className={cn("relative cursor-pointer overflow-hidden select-none", className)}
      onPointerDown={() => (chatterUntil.current = performance.now() + 900)}
      role="img"
      aria-label="Animierter Totenkopf aus Schriftzeichen, der dem Mauszeiger folgt"
    >
      <pre
        ref={textRef}
        aria-hidden
        className="absolute inset-0 m-0 flex items-center justify-center font-mono whitespace-pre text-foreground/85"
      />
      <pre
        ref={eyesRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 m-0 flex items-center justify-center font-mono font-bold whitespace-pre text-destructive [text-shadow:0_0_6px_var(--destructive),0_0_14px_var(--destructive)]"
      />
    </div>
  )
}
