import { ArrowLeftIcon, ArrowRightIcon, MapPinIcon, XIcon } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"
import { Globe, MarkerSwatch } from "@/components/Globe"
import { SourceRefs } from "@/components/SourceRefs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { HOTSPOTS } from "@/data/hotspots"
import {
  PATHOGEN_SITE_KIND_BY_ID,
  PATHOGEN_SITE_KINDS,
  PATHOGEN_SITES,
  type PathogenSite,
} from "@/data/pathogen-sites"
import { KIND_META, PATHOGEN_BY_ID, type Pathogen, type PathogenKind } from "@/data/pathogens"
import { formatNumber, formatRange } from "@/lib/format"
import { cn } from "@/lib/utils"
import { listParam, toggleInList, type UpdateParams } from "./helpers"
import { PATHOGEN_SHAPE, pathogenSiteColor, pathogenSiteHollow, pathogenSitePoint } from "./points"
import { ChipRow, FilterChip } from "./shared"

const KIND_ORDER: PathogenKind[] = ["virus", "bakterium", "parasit", "pilz", "prion"]

/** Erreger mit mindestens einem Ort, nach Toten pro Jahr. */
const MAPPED: Pathogen[] = [...new Set(PATHOGEN_SITES.map((s) => s.pathogenId))]
  .map((id) => PATHOGEN_BY_ID[id])
  .sort((a, b) => (b.deathsPerYear?.best ?? -1) - (a.deathsPerYear?.best ?? -1))

const sitesOf = (id: string) => PATHOGEN_SITES.filter((s) => s.pathogenId === id)

function SiteSwatch({ site, size }: { site: PathogenSite; size?: number }) {
  return (
    <MarkerSwatch
      shape={PATHOGEN_SHAPE[PATHOGEN_BY_ID[site.pathogenId].kind]}
      color={pathogenSiteColor(site.kind)}
      hollow={pathogenSiteHollow(site.kind)}
      size={size}
    />
  )
}

export function PathogenLayer({ params, update }: { params: URLSearchParams; update: UpdateParams }) {
  const [hoverId, setHoverId] = useState<string | null>(null)
  const filter = listParam(params, "erreger").filter((id) => PATHOGEN_BY_ID[id])
  const selected = PATHOGEN_SITES.find((s) => s.id === params.get("punkt")) ?? null
  const visible = PATHOGEN_SITES.filter((s) => filter.length === 0 || filter.includes(s.pathogenId))
  const single = filter.length === 1 ? PATHOGEN_BY_ID[filter[0]] : null
  const focusSite = selected ?? (single ? visible.find((s) => s.kind !== "historisch") ?? visible[0] : null)

  return (
    <>
      <div className="space-y-2">
        {KIND_ORDER.map((kind) => {
          const members = MAPPED.filter((p) => p.kind === kind)
          if (members.length === 0) return null
          return (
            <ChipRow
              key={kind}
              label={
                <>
                  <MarkerSwatch shape={PATHOGEN_SHAPE[kind]} color="var(--muted-foreground)" />
                  {KIND_META[kind].plural}
                </>
              }
            >
              {members.map((p) => (
                <FilterChip
                  key={p.id}
                  active={filter.includes(p.id)}
                  onClick={() => update({ erreger: toggleInList(filter, p.id), punkt: null })}
                  count={sitesOf(p.id).length}
                >
                  {p.name}
                </FilterChip>
              ))}
            </ChipRow>
          )
        })}
        {filter.length > 0 && (
          <Button variant="ghost" size="sm" onClick={() => update({ erreger: null, punkt: null })}>
            <XIcon /> Alle Erreger zeigen
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <Globe
            points={visible.map(pathogenSitePoint)}
            selectedId={selected?.id ?? null}
            highlightCountryIds={selected?.countryIds}
            hoverId={hoverId}
            onHover={setHoverId}
            onSelect={(id) => update({ punkt: id })}
            focus={focusSite ? [focusSite.lon, focusSite.lat] : null}
            legend={<PathogenLegend />}
            ariaLabel="Globus mit Seuchenherden, Ausbrüchen und Orten der Seuchengeschichte. Ziehen zum Drehen."
          />
          <div className="mt-2 sm:hidden">
            <PathogenLegend />
          </div>
        </div>

        {selected ? (
          <SiteDetail site={selected} onBack={() => update({ punkt: null })} />
        ) : single ? (
          <PathogenSites
            pathogen={single}
            hoverId={hoverId}
            onHover={setHoverId}
            onSelect={(id) => update({ punkt: id })}
            onBack={() => update({ erreger: null })}
          />
        ) : (
          <PathogenRanking
            pathogens={filter.length ? filter.map((id) => PATHOGEN_BY_ID[id]) : MAPPED}
            onSelect={(id) => update({ erreger: id, punkt: null })}
          />
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        Die Orte sind Beispiele: Dauerherde mit besonders vielen Toten, große Ausbrüche und Wendepunkte
        der Seuchengeschichte. Wie sich die Toten eines Erregers auf die Weltregionen verteilen,
        steht im Steckbrief.
      </p>
    </>
  )
}

function PathogenLegend() {
  return (
    <div className="w-fit rounded-lg border bg-background/80 px-2.5 py-1.5 text-xs backdrop-blur">
      <p className="mb-1 text-muted-foreground">Art des Orts</p>
      <ul className="space-y-0.5">
        {PATHOGEN_SITE_KINDS.map((k) => (
          <li key={k.id} className="flex items-center gap-1.5">
            <MarkerSwatch shape="circle" color={pathogenSiteColor(k.id)} hollow={pathogenSiteHollow(k.id)} />
            {k.label}
          </li>
        ))}
      </ul>
      <p className="mt-1.5 mb-1 text-muted-foreground">Form = Erreger</p>
      <ul className="flex flex-wrap gap-x-2 gap-y-0.5">
        {KIND_ORDER.map((k) => (
          <li key={k} className="flex items-center gap-1">
            <MarkerSwatch shape={PATHOGEN_SHAPE[k]} color="var(--muted-foreground)" size={10} />
            {KIND_META[k].label}
          </li>
        ))}
      </ul>
    </div>
  )
}

function DeathsLine({ pathogen: p }: { pathogen: Pathogen }) {
  return p.deathsPerYear ? (
    <span className="text-right tabular-nums">
      <span className="block text-sm font-medium">{formatNumber(p.deathsPerYear.best)}</span>
      <span className="block text-xs text-muted-foreground">pro Jahr</span>
    </span>
  ) : (
    <span className="text-xs text-muted-foreground">Ausbrüche</span>
  )
}

function PathogenRanking({ pathogens, onSelect }: { pathogens: Pathogen[]; onSelect: (id: string) => void }) {
  return (
    <Card className="xl:max-h-180">
      <CardHeader>
        <CardTitle>{pathogens.length} Erreger auf dem Globus</CardTitle>
        <CardDescription>Nach Toten pro Jahr. Anklicken zeigt die Orte.</CardDescription>
      </CardHeader>
      <CardContent className="min-h-0 overflow-y-auto">
        <ul className="-mx-2 space-y-0.5">
          {pathogens.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => onSelect(p.id)}
                className="flex w-full items-start gap-2.5 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-muted"
              >
                <span className="pt-1">
                  <MarkerSwatch shape={PATHOGEN_SHAPE[p.kind]} color="var(--muted-foreground)" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{p.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {KIND_META[p.kind].label} · {sitesOf(p.id).length} Orte
                  </span>
                </span>
                <DeathsLine pathogen={p} />
              </button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function PathogenSummary({ pathogen: p }: { pathogen: Pathogen }) {
  return (
    <div className="space-y-3 text-sm">
      <p className="leading-relaxed text-foreground/80">{p.summary}</p>
      <dl className="divide-y">
        <div className="grid grid-cols-[7rem_1fr] gap-2 py-1.5">
          <dt className="text-muted-foreground">Tote pro Jahr</dt>
          <dd>
            {p.deathsPerYear
              ? `${formatNumber(p.deathsPerYear.best)} (Spanne ${formatRange(p.deathsPerYear)}, ${p.deathsYear})`
              : "nur in Ausbrüchen"}
          </dd>
        </div>
        <div className="grid grid-cols-[7rem_1fr] gap-2 py-1.5">
          <dt className="text-muted-foreground">Krankheit</dt>
          <dd>{p.disease}</dd>
        </div>
      </dl>
      <Button variant="outline" size="sm" nativeButton={false} render={<Link to={`/erreger/${p.id}`} />}>
        Steckbrief {p.name}
        <ArrowRightIcon />
      </Button>
    </div>
  )
}

function PathogenSites({
  pathogen: p,
  hoverId,
  onHover,
  onSelect,
  onBack,
}: {
  pathogen: Pathogen
  hoverId: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
  onBack: () => void
}) {
  const sites = sitesOf(p.id)
  return (
    <Card className="xl:max-h-180">
      <CardHeader className="space-y-2">
        <Button variant="ghost" size="sm" className="-ml-2 w-fit" onClick={onBack}>
          <ArrowLeftIcon /> Alle Erreger
        </Button>
        <CardTitle className="flex items-center gap-2 text-xl">
          <MarkerSwatch shape={PATHOGEN_SHAPE[p.kind]} color="var(--muted-foreground)" size={16} />
          {p.name}
        </CardTitle>
        <Badge variant="outline" className="w-fit">
          {KIND_META[p.kind].label}
        </Badge>
      </CardHeader>
      <CardContent className="min-h-0 space-y-5 overflow-y-auto">
        <PathogenSummary pathogen={p} />
        <div className="border-t pt-4">
          <h3 className="mb-1.5 text-sm font-medium">{sites.length} Orte</h3>
          <ul className="-mx-2 space-y-0.5">
            {sites.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => onSelect(s.id)}
                  onMouseEnter={() => onHover(s.id)}
                  onMouseLeave={() => onHover(null)}
                  className={cn(
                    "flex w-full items-start gap-2.5 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-muted",
                    hoverId === s.id && "bg-muted"
                  )}
                >
                  <span className="pt-1">
                    <SiteSwatch site={s} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{s.name}</span>
                    <span className="block text-xs text-muted-foreground">
                      {s.period} · {PATHOGEN_SITE_KIND_BY_ID[s.kind].label}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}

function SiteDetail({ site: s, onBack }: { site: PathogenSite; onBack: () => void }) {
  const p = PATHOGEN_BY_ID[s.pathogenId]
  const hotspot = s.hotspotId ? HOTSPOTS.find((h) => h.id === s.hotspotId) : undefined
  return (
    <Card>
      <CardHeader className="space-y-2">
        <Button variant="ghost" size="sm" className="-ml-2 w-fit" onClick={onBack}>
          <ArrowLeftIcon /> Zurück
        </Button>
        <CardTitle className="text-xl">
          {p.name}: {s.name}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {s.country} · {s.period}
          {s.approx && " · Lage ungefähr"}
        </p>
        <Badge variant="outline" className="w-fit gap-1.5">
          <SiteSwatch site={s} size={10} />
          {PATHOGEN_SITE_KIND_BY_ID[s.kind].label}
        </Badge>
        <CardDescription className="text-sm leading-relaxed text-foreground/80">{s.detail}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="border-t pt-4">
          <h3 className="mb-2 text-sm font-medium">{p.name} weltweit</h3>
          <PathogenSummary pathogen={p} />
        </div>
        {hotspot && (
          <div className="flex flex-wrap items-center gap-2 border-t pt-4">
            <span className="text-xs text-muted-foreground">Gefährlicher Ort:</span>
            <Badge variant="outline" className="gap-1" render={<Link to={`/globus?ebene=orte&ort=${hotspot.id}`} />}>
              <MapPinIcon className="size-3" />
              {hotspot.name}
            </Badge>
          </div>
        )}
        <p className="border-t pt-4">
          <span className="text-xs text-muted-foreground">Quellen: </span>
          <SourceRefs ids={[...new Set([...s.sourceIds, ...p.sourceIds])]} />
        </p>
      </CardContent>
    </Card>
  )
}
