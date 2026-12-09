import { ArrowLeftIcon, MapPinIcon, XIcon } from "lucide-react"
import { useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router"
import {
  Globe,
  RegionSwatch,
  SeverityLegend,
  type CountryLayer,
  type RegionSlot,
} from "@/components/Globe"
import { EventLayer } from "@/components/globe/EventLayer"
import { MiningLayer } from "@/components/globe/MiningLayer"
import { OverviewLayer } from "@/components/globe/OverviewLayer"
import { PathogenLayer } from "@/components/globe/PathogenLayer"
import { WildlifeLayer } from "@/components/globe/WildlifeLayer"
import { hotspotPoint, listParam, toggleInList } from "@/components/globe/helpers"
import { DangerList, FilterChip } from "@/components/globe/shared"
import { SourceRefs } from "@/components/SourceRefs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DANGERS,
  DANGER_BY_ID,
  HOTSPOTS,
  SEVERITY_LABEL,
  type DangerId,
  type Hotspot,
} from "@/data/hotspots"
import { PRODUCT_BY_ID } from "@/data/products"
import {
  REGION_PROFILES,
  REGION_THEMES,
  THEME_BY_ID,
  type RegionCategory,
  type RegionProfile,
  type RegionTheme,
  type RegionThemeId,
} from "@/data/regions"
import { countryCentroid, type LonLat } from "@/lib/geo"
import { cn } from "@/lib/utils"

type PointLayer = "alle" | "orte" | "rohstoffe" | "wildtiere" | "erreger" | "katastrophen"
type Layer = PointLayer | RegionThemeId

const POINT_LAYER_IDS: PointLayer[] = ["alle", "orte", "rohstoffe", "wildtiere", "erreger", "katastrophen"]

const LAYERS: { id: Layer; label: string }[] = [
  { id: "alle", label: "Alle Punkte" },
  { id: "orte", label: "Gefährliche Orte" },
  { id: "katastrophen", label: "Katastrophen" },
  { id: "erreger", label: "Krankheitserreger" },
  { id: "rohstoffe", label: "Rohstoffe" },
  { id: "wildtiere", label: "Wildtiere" },
  ...REGION_THEMES.map((t) => ({ id: t.id, label: t.label })),
]

export function GlobePage() {
  const [params, setParams] = useSearchParams()
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [hoverCountry, setHoverCountry] = useState<string | null>(null)

  const layerParam = params.get("ebene")
  // Ohne Ebene: alle Punkte; alte Links mit ?ort=… öffnen weiter die Ebene Orte
  const layer: Layer = LAYERS.some((l) => l.id === layerParam)
    ? (layerParam as Layer)
    : params.has("ort") || params.has("gefahr")
      ? "orte"
      : "alle"
  const theme = (POINT_LAYER_IDS as Layer[]).includes(layer) ? null : THEME_BY_ID[layer as RegionThemeId]

  const filter = listParam(params, "gefahr") as DangerId[]
  const selected = layer === "orte" ? (HOTSPOTS.find((h) => h.id === params.get("ort")) ?? null) : null

  const profiles = useMemo(
    () => (theme ? REGION_PROFILES.filter((r) => r.theme === theme.id) : []),
    [theme]
  )
  const selectedProfile = profiles.find((r) => r.countryId === params.get("land")) ?? null

  const visible = HOTSPOTS.filter(
    (h) => filter.length === 0 || h.dangers.some((d) => filter.includes(d.type))
  )

  function update(changes: Record<string, string | null>) {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(changes)) {
      if (v) next.set(k, v)
      else next.delete(k)
    }
    setParams(next, { replace: true })
  }

  const countryLayer: CountryLayer | undefined = theme
    ? {
        slots: new Map(
          profiles.map((r) => [r.countryId, categoryOf(theme, r).slot] as [string, RegionSlot])
        ),
        selectedId: selectedProfile?.countryId ?? null,
        hoverId: hoverCountry,
        onHover: setHoverCountry,
        onSelect: (id) => update({ land: id }),
        describe: (id) => {
          const r = profiles.find((p) => p.countryId === id)
          return r ? { title: r.country, subtitle: categoryOf(theme, r).label } : null
        },
      }
    : undefined

  const focus: LonLat | null = selected
    ? [selected.lon, selected.lat]
    : selectedProfile
      ? countryCentroid(selectedProfile.countryId)
      : null

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Globus</h1>
        <p className="max-w-2xl text-muted-foreground">
          Wo auf der Erde gestorben wird: gefährliche Orte, Katastrophen von Delft bis Bandar Abbas,
          Seuchenherde und Ausbrüche, Bergbau und Wildtiere. „Alle Punkte“ zeigt alles auf einmal,
          die einzelnen Ebenen erklären es. Drogen, Pestizide und Sprengstoffe zeigen, wie
          verschieden dieselbe Gefahr in den Ländern aussieht. Ziehen zum Drehen, anklicken für
          Details.
        </p>
      </header>

      <div
        role="group"
        aria-label="Ebene"
        className="inline-flex flex-wrap gap-1 rounded-lg border bg-muted/40 p-1"
      >
        {LAYERS.map((l) => (
          <button
            key={l.id}
            type="button"
            aria-pressed={layer === l.id}
            onClick={() =>
              update({
                ebene: l.id === "alle" ? null : l.id,
                land: null,
                ort: null,
                gefahr: null,
                rohstoff: null,
                art: null,
                tier: null,
                erreger: null,
                punkt: null,
              })
            }
            className={cn(
              "rounded-md px-3 py-1.5 text-sm transition-colors",
              layer === l.id
                ? "bg-background font-medium shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {l.label}
          </button>
        ))}
      </div>

      {layer === "alle" ? (
        <OverviewLayer onOpen={(href) => setParams(new URL(href, window.location.origin).searchParams)} />
      ) : layer === "rohstoffe" ? (
        <MiningLayer params={params} update={update} />
      ) : layer === "katastrophen" ? (
        <EventLayer params={params} update={update} />
      ) : layer === "erreger" ? (
        <PathogenLayer params={params} update={update} />
      ) : layer === "wildtiere" ? (
        <WildlifeLayer params={params} update={update} />
      ) : (
        <>
          {theme ? (
            <p className="text-sm text-muted-foreground">{theme.question}</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {DANGERS.map((d) => {
                const Icon = d.icon
                return (
                  <FilterChip
                    key={d.id}
                    active={filter.includes(d.id)}
                    onClick={() => update({ gefahr: toggleInList(filter, d.id) })}
                    icon={<Icon className="size-3.5" />}
                    count={HOTSPOTS.filter((h) => h.dangers.some((x) => x.type === d.id)).length}
                  >
                    {d.label}
                  </FilterChip>
                )
              })}
              {filter.length > 0 && (
                <Button variant="ghost" size="sm" onClick={() => update({ gefahr: null })}>
                  <XIcon /> Filter zurücksetzen
                </Button>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
            <div className="min-w-0">
              <Globe
                points={theme ? [] : visible.map(hotspotPoint)}
                selectedId={selected?.id ?? null}
                highlightCountryIds={selected?.countryIds}
                hoverId={hoverId}
                onHover={setHoverId}
                onSelect={(id) => update({ ort: id })}
                focus={focus}
                countryLayer={countryLayer}
                legend={theme ? <CategoryLegend theme={theme} /> : <SeverityLegend />}
              />
              {/* Auf schmalen Bildschirmen steht die Legende unter dem Globus statt darauf */}
              <div className="mt-2 sm:hidden">
                {theme ? <CategoryLegend theme={theme} /> : <SeverityLegend className="w-fit" />}
              </div>
            </div>

            {theme ? (
              selectedProfile ? (
                <RegionDetail
                  theme={theme}
                  profile={selectedProfile}
                  onBack={() => update({ land: null })}
                />
              ) : (
                <RegionList
                  theme={theme}
                  profiles={profiles}
                  hoverId={hoverCountry}
                  onHover={setHoverCountry}
                  onSelect={(id) => update({ land: id })}
                />
              )
            ) : selected ? (
              <HotspotDetail hotspot={selected} onBack={() => update({ ort: null })} />
            ) : (
              <HotspotList
                hotspots={visible}
                hoverId={hoverId}
                onHover={setHoverId}
                onSelect={(id) => update({ ort: id })}
              />
            )}
          </div>

          <p className="text-xs text-muted-foreground">
            {theme
              ? "Die Zuordnung der Länder ist eine redaktionelle Einordnung: Sie zeigt, was die Lage am stärksten prägt, nicht die einzige Substanz oder Nutzung. Grau = keine Einordnung."
              : "Gefahrenstufen sind redaktionelle Einschätzungen. Die Lage in Kriegs- und Krisengebieten ändert sich schnell; aktuelle Reisewarnungen stehen beim Auswärtigen Amt."}
          </p>
        </>
      )}
    </div>
  )
}

function categoryOf(theme: RegionTheme, r: RegionProfile): RegionCategory {
  return theme.categories.find((c) => c.id === r.category) ?? theme.categories[0]
}

function CategoryLegend({ theme }: { theme: RegionTheme }) {
  return (
    <div className="max-w-56 rounded-lg border bg-background/80 px-2.5 py-1.5 text-xs backdrop-blur">
      <p className="mb-1 text-muted-foreground">{theme.label}</p>
      <ul className="space-y-0.5">
        {theme.categories.map((c) => (
          <li key={c.id} className="flex items-center gap-1.5">
            <RegionSwatch slot={c.slot} />
            {c.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

function RegionList({
  theme,
  profiles,
  hoverId,
  onHover,
  onSelect,
}: {
  theme: RegionTheme
  profiles: RegionProfile[]
  hoverId: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
}) {
  return (
    <Card className="xl:max-h-180">
      <CardHeader>
        <CardTitle>
          {theme.label}: {profiles.length} Länder
        </CardTitle>
        <CardDescription>Nach Kategorie gruppiert</CardDescription>
      </CardHeader>
      <CardContent className="min-h-0 space-y-5 overflow-y-auto">
        {theme.categories.map((c) => {
          const members = profiles
            .filter((r) => r.category === c.id)
            .sort((a, b) => a.country.localeCompare(b.country, "de"))
          if (members.length === 0) return null
          return (
            <section key={c.id}>
              <h3 className="flex items-center gap-2 text-sm font-medium">
                <RegionSwatch slot={c.slot} />
                {c.label}
              </h3>
              <p className="mt-0.5 mb-1.5 text-xs text-muted-foreground">{c.description}</p>
              <ul className="-mx-2 space-y-0.5">
                {members.map((r) => (
                  <li key={r.countryId}>
                    <button
                      type="button"
                      onClick={() => onSelect(r.countryId)}
                      onMouseEnter={() => onHover(r.countryId)}
                      onMouseLeave={() => onHover(null)}
                      className={cn(
                        "flex w-full flex-col rounded-md px-2 py-1.5 text-left transition-colors hover:bg-muted",
                        hoverId === r.countryId && "bg-muted"
                      )}
                    >
                      <span className="text-sm font-medium">{r.country}</span>
                      <span className="text-xs text-muted-foreground">{r.headline}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </CardContent>
    </Card>
  )
}

function RegionDetail({
  theme,
  profile: r,
  onBack,
}: {
  theme: RegionTheme
  profile: RegionProfile
  onBack: () => void
}) {
  const cat = categoryOf(theme, r)
  const products = [...new Set([...(r.productIds ?? []), ...(cat.productIds ?? [])])]
    .map((id) => PRODUCT_BY_ID[id])
    .filter(Boolean)
  const hotspots = (r.hotspotIds ?? []).map((id) => HOTSPOTS.find((h) => h.id === id)).filter(
    (h): h is Hotspot => !!h
  )
  // Dasselbe Land in den anderen Ebenen
  const elsewhere = REGION_PROFILES.filter((p) => p.countryId === r.countryId && p.theme !== r.theme)

  return (
    <Card>
      <CardHeader className="space-y-2">
        <Button variant="ghost" size="sm" className="-ml-2 w-fit" onClick={onBack}>
          <ArrowLeftIcon /> Alle Länder
        </Button>
        <CardTitle className="text-xl">{r.country}</CardTitle>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <Badge variant="outline" className="gap-1.5">
            <RegionSwatch slot={cat.slot} className="size-2.5" />
            {cat.label}
          </Badge>
        </div>
        <CardDescription className="text-base font-medium text-foreground">
          {r.headline}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <ul className="list-disc space-y-2 pl-5 text-sm">
          {r.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        {products.length > 0 && (
          <div className="border-t pt-4">
            <h3 className="mb-2 text-sm font-medium">Produkte</h3>
            <div className="flex flex-wrap gap-2">
              {products.map((p) => (
                <Badge key={p.id} variant="secondary" render={<Link to={`/produkt/${p.id}`} />}>
                  {p.name} →
                </Badge>
              ))}
            </div>
          </div>
        )}

        {(hotspots.length > 0 || elsewhere.length > 0) && (
          <div className="space-y-2 border-t pt-4">
            {hotspots.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted-foreground">Orte:</span>
                {hotspots.map((h) => (
                  <Badge
                    key={h.id}
                    variant="outline"
                    render={<Link to={`/globus?ebene=orte&ort=${h.id}`} />}
                    className="gap-1"
                  >
                    <MapPinIcon className="size-3" />
                    {h.name}
                  </Badge>
                ))}
              </div>
            )}
            {elsewhere.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted-foreground">Auch in:</span>
                {elsewhere.map((p) => (
                  <Badge
                    key={p.theme}
                    variant="outline"
                    render={<Link to={`/globus?ebene=${p.theme}&land=${p.countryId}`} />}
                  >
                    {THEME_BY_ID[p.theme].label}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        )}

        <p className="border-t pt-4">
          <span className="text-xs text-muted-foreground">Quellen: </span>
          <SourceRefs ids={r.sourceIds} />
        </p>
      </CardContent>
    </Card>
  )
}

function SeverityDot({ severity }: { severity: Hotspot["severity"] }) {
  return (
    <span
      className="inline-block size-2.5 shrink-0 rounded-full"
      style={{ background: `var(--sev-${severity})` }}
    />
  )
}

function HotspotList({
  hotspots,
  hoverId,
  onHover,
  onSelect,
}: {
  hotspots: Hotspot[]
  hoverId: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
}) {
  const sorted = [...hotspots].sort(
    (a, b) => b.severity - a.severity || a.name.localeCompare(b.name, "de")
  )
  return (
    <Card className="xl:max-h-180">
      <CardHeader>
        <CardTitle>{sorted.length} Orte</CardTitle>
        <CardDescription>Nach Gefahrenstufe sortiert</CardDescription>
      </CardHeader>
      <CardContent className="min-h-0 overflow-y-auto">
        <ul className="-mx-2 space-y-0.5">
          {sorted.map((h) => (
            <li key={h.id}>
              <button
                type="button"
                onClick={() => onSelect(h.id)}
                onMouseEnter={() => onHover(h.id)}
                onMouseLeave={() => onHover(null)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-md px-2 py-2 text-left transition-colors hover:bg-muted",
                  hoverId === h.id && "bg-muted"
                )}
              >
                <span className="pt-1.5">
                  <SeverityDot severity={h.severity} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{h.name}</span>
                  <span className="block text-xs text-muted-foreground">{h.country}</span>
                </span>
                <span className="flex shrink-0 gap-1 pt-1 text-muted-foreground">
                  {[...new Set(h.dangers.map((d) => d.type))].map((t) => {
                    const Icon = DANGER_BY_ID[t].icon
                    return <Icon key={t} className="size-3.5" aria-label={DANGER_BY_ID[t].label} />
                  })}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function HotspotDetail({ hotspot: h, onBack }: { hotspot: Hotspot; onBack: () => void }) {
  const products = (h.productIds ?? []).map((id) => PRODUCT_BY_ID[id]).filter(Boolean)
  const regions = REGION_PROFILES.filter((r) => h.countryIds.includes(r.countryId))

  return (
    <Card>
      <CardHeader className="space-y-2">
        <Button variant="ghost" size="sm" className="-ml-2 w-fit" onClick={onBack}>
          <ArrowLeftIcon /> Alle Orte
        </Button>
        <CardTitle className="text-xl">{h.name}</CardTitle>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>{h.country}</span>
          <Badge variant="outline" className="gap-1.5">
            <SeverityDot severity={h.severity} />
            Gefahr {SEVERITY_LABEL[h.severity]} ({h.severity}/5)
          </Badge>
        </div>
        <CardDescription className="text-sm leading-relaxed text-foreground/80">
          {h.summary}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div>
          <h3 className="mb-3 text-sm font-medium">Die größten Gefahren</h3>
          <DangerList dangers={h.dangers} />
        </div>

        {products.length > 0 && (
          <div className="border-t pt-4">
            <h3 className="mb-2 text-sm font-medium">Zusammenhang mit Produkten</h3>
            <div className="flex flex-wrap gap-2">
              {products.map((p) => (
                <Badge key={p.id} variant="secondary" render={<Link to={`/produkt/${p.id}`} />}>
                  {p.name} →
                </Badge>
              ))}
            </div>
          </div>
        )}

        {regions.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-t pt-4">
            <span className="text-xs text-muted-foreground">Land im Vergleich:</span>
            {regions.map((r) => (
              <Badge
                key={`${r.theme}-${r.countryId}`}
                variant="outline"
                render={<Link to={`/globus?ebene=${r.theme}&land=${r.countryId}`} />}
              >
                {THEME_BY_ID[r.theme].label}: {r.country}
              </Badge>
            ))}
          </div>
        )}

        {h.sourceIds.length > 0 && (
          <p className="border-t pt-4">
            <span className="text-xs text-muted-foreground">Quellen: </span>
            <SourceRefs ids={h.sourceIds} />
          </p>
        )}
      </CardContent>
    </Card>
  )
}
