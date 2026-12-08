import { ArrowLeftIcon, MapPinIcon, XIcon } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"
import { Globe, MarkerSwatch, type GlobePoint } from "@/components/Globe"
import { SourceRefs } from "@/components/SourceRefs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ANIMAL_BY_ID,
  ANIMAL_SITES,
  ANIMALS,
  MECHANISM_BY_ID,
  MECHANISMS,
  type Animal,
  type AnimalMechanism,
  type AnimalSite,
} from "@/data/animals"
import { HOTSPOTS } from "@/data/hotspots"
import { formatNumber, formatRange } from "@/lib/format"
import { cn } from "@/lib/utils"
import { LEVEL_LABEL, listParam, toggleInList, type UpdateParams } from "./helpers"
import { ChipRow, FilterChip, LevelMeter } from "./shared"

function mechanismColor(m: AnimalMechanism): string {
  const slot = MECHANISM_BY_ID[m].slot
  return slot ? `var(--region-${slot})` : "var(--muted-foreground)"
}

function AnimalSwatch({ animal, size }: { animal: Animal; size?: number }) {
  const meta = MECHANISM_BY_ID[animal.mechanism]
  return <MarkerSwatch shape={meta.shape} color={mechanismColor(animal.mechanism)} hollow={!meta.slot} size={size} />
}

const byDeaths = (a: Animal, b: Animal) => (b.deathsPerYear?.best ?? -1) - (a.deathsPerYear?.best ?? -1)

function sitePoint(s: AnimalSite): GlobePoint {
  const animal = ANIMAL_BY_ID[s.animalId]
  const meta = MECHANISM_BY_ID[animal.mechanism]
  return {
    id: s.id,
    lon: s.lon,
    lat: s.lat,
    r: 3 + s.level * 1.5,
    color: mechanismColor(animal.mechanism),
    shape: meta.shape,
    hollow: !meta.slot,
    z: s.level,
    label: `${animal.name}: ${s.name}, Gefahr ${LEVEL_LABEL[s.level]}`,
    tooltip: (
      <>
        <p className="font-medium">{s.name}</p>
        <p className="text-muted-foreground">{s.country}</p>
        <p className="mt-1">
          {s.species ?? animal.name} · {meta.label}
        </p>
      </>
    ),
  }
}

export function WildlifeLayer({ params, update }: { params: URLSearchParams; update: UpdateParams }) {
  const [hoverId, setHoverId] = useState<string | null>(null)
  const filter = listParam(params, "tier").filter((id) => ANIMAL_BY_ID[id])
  const selected = ANIMAL_SITES.find((s) => s.id === params.get("punkt")) ?? null
  const visible = ANIMAL_SITES.filter((s) => filter.length === 0 || filter.includes(s.animalId))
  const single = filter.length === 1 ? ANIMAL_BY_ID[filter[0]] : null
  // Bei genau einem Tier zum gefährlichsten seiner Orte drehen
  const focusSite =
    selected ?? (single ? [...visible].sort((a, b) => b.level - a.level)[0] ?? null : null)

  return (
    <>
      <div className="space-y-2">
        {MECHANISMS.map((m) => (
          <ChipRow
            key={m.id}
            label={
              <>
                <MarkerSwatch shape={m.shape} color={mechanismColor(m.id)} hollow={!m.slot} />
                {m.label}
              </>
            }
          >
              {ANIMALS.filter((a) => a.mechanism === m.id)
                .sort(byDeaths)
                .map((a) => (
                  <FilterChip
                    key={a.id}
                    active={filter.includes(a.id)}
                    onClick={() => update({ tier: toggleInList(filter, a.id), punkt: null })}
                    count={ANIMAL_SITES.filter((s) => s.animalId === a.id).length}
                  >
                    {a.name}
                  </FilterChip>
                ))}
          </ChipRow>
        ))}
        {filter.length > 0 && (
          <Button variant="ghost" size="sm" onClick={() => update({ tier: null, punkt: null })}>
            <XIcon /> Alle Tiere zeigen
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <Globe
            points={visible.map(sitePoint)}
            selectedId={selected?.id ?? null}
            highlightCountryIds={selected?.countryIds}
            hoverId={hoverId}
            onHover={setHoverId}
            onSelect={(id) => update({ punkt: id })}
            focus={focusSite ? [focusSite.lon, focusSite.lat] : null}
            legend={<WildlifeLegend />}
            ariaLabel="Globus mit Orten, an denen Wildtiere Menschen töten. Ziehen zum Drehen."
          />
          <div className="mt-2 sm:hidden">
            <WildlifeLegend />
          </div>
        </div>

        {selected ? (
          <SiteDetail site={selected} onBack={() => update({ punkt: null })} />
        ) : single ? (
          <AnimalDetail
            animal={single}
            hoverId={hoverId}
            onHover={setHoverId}
            onSelect={(id) => update({ punkt: id })}
            onBack={() => update({ tier: null })}
          />
        ) : (
          <AnimalRanking
            animals={filter.length ? filter.map((id) => ANIMAL_BY_ID[id]) : ANIMALS}
            onSelect={(id) => update({ tier: id, punkt: null })}
          />
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        Tote pro Jahr sind Größenordnungen. Krankheitsüberträger sind gut erfasst (WHO), Angriffe
        nur in wenigen Ländern. Die Orte sind Beispiele, an denen die Gefahr besonders groß oder
        bekannt ist; die Tiere leben auch anderswo.
      </p>
    </>
  )
}

function WildlifeLegend() {
  return (
    <div className="w-fit rounded-lg border bg-background/80 px-2.5 py-1.5 text-xs backdrop-blur">
      <p className="mb-1 text-muted-foreground">Wie das Tier tötet</p>
      <ul className="space-y-0.5">
        {MECHANISMS.map((m) => (
          <li key={m.id} className="flex items-center gap-1.5">
            <MarkerSwatch shape={m.shape} color={mechanismColor(m.id)} hollow={!m.slot} />
            {m.label}
          </li>
        ))}
      </ul>
      <p className="mt-1 text-muted-foreground">Größe = Gefahr am Ort</p>
    </div>
  )
}

function DeathsLine({ animal }: { animal: Animal }) {
  return animal.deathsPerYear ? (
    <span className="text-right tabular-nums">
      <span className="block text-sm font-medium">{formatNumber(animal.deathsPerYear.best)}</span>
      <span className="block text-xs text-muted-foreground">{formatRange(animal.deathsPerYear)}</span>
    </span>
  ) : (
    <span className="text-xs text-muted-foreground">nicht beziffert</span>
  )
}

function AnimalRanking({ animals, onSelect }: { animals: Animal[]; onSelect: (id: string) => void }) {
  const sorted = [...animals].sort(byDeaths)
  return (
    <Card className="xl:max-h-180">
      <CardHeader>
        <CardTitle>Tote pro Jahr nach Tierart</CardTitle>
        <CardDescription>Weltweit, beste Schätzung und Spanne. Anklicken zeigt die Orte.</CardDescription>
      </CardHeader>
      <CardContent className="min-h-0 overflow-y-auto">
        <ol className="-mx-2 space-y-0.5">
          {sorted.map((a, i) => (
            <li key={a.id}>
              <button
                type="button"
                onClick={() => onSelect(a.id)}
                className="flex w-full items-start gap-2.5 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-muted"
              >
                <span className="w-5 pt-0.5 text-right text-xs text-muted-foreground tabular-nums">{i + 1}</span>
                <span className="pt-1">
                  <AnimalSwatch animal={a} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{a.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {MECHANISM_BY_ID[a.mechanism].label}
                    {a.diseases && a.mechanism === "krankheit" && `: ${a.diseases.join(", ")}`}
                  </span>
                </span>
                <DeathsLine animal={a} />
              </button>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}

function AnimalFacts({ animal: a }: { animal: Animal }) {
  return (
    <div className="space-y-3 text-sm">
      <p className="leading-relaxed text-foreground/80">{a.summary}</p>
      <dl className="divide-y">
        <div className="grid grid-cols-[7rem_1fr] gap-2 py-1.5">
          <dt className="text-muted-foreground">Tote pro Jahr</dt>
          <dd>
            {a.deathsPerYear
              ? `${formatNumber(a.deathsPerYear.best)} (Spanne ${formatRange(a.deathsPerYear)})`
              : "nicht beziffert"}
            {a.deathsNote && <span className="mt-0.5 block text-xs text-muted-foreground">{a.deathsNote}</span>}
          </dd>
        </div>
        <div className="grid grid-cols-[7rem_1fr] gap-2 py-1.5">
          <dt className="text-muted-foreground">Arten</dt>
          <dd>{a.species}</dd>
        </div>
        {a.diseases && (
          <div className="grid grid-cols-[7rem_1fr] gap-2 py-1.5">
            <dt className="text-muted-foreground">Krankheiten</dt>
            <dd>{a.diseases.join(", ")}</dd>
          </div>
        )}
        <div className="grid grid-cols-[7rem_1fr] gap-2 py-1.5">
          <dt className="text-muted-foreground">Verbreitung</dt>
          <dd>{a.range}</dd>
        </div>
      </dl>
    </div>
  )
}

function AnimalDetail({
  animal: a,
  hoverId,
  onHover,
  onSelect,
  onBack,
}: {
  animal: Animal
  hoverId: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
  onBack: () => void
}) {
  const sites = ANIMAL_SITES.filter((s) => s.animalId === a.id).sort(
    (x, y) => y.level - x.level || x.name.localeCompare(y.name, "de")
  )
  return (
    <Card className="xl:max-h-180">
      <CardHeader className="space-y-2">
        <Button variant="ghost" size="sm" className="-ml-2 w-fit" onClick={onBack}>
          <ArrowLeftIcon /> Alle Tiere
        </Button>
        <CardTitle className="flex items-center gap-2 text-xl">
          <AnimalSwatch animal={a} size={16} />
          {a.name}
        </CardTitle>
        <Badge variant="outline" className="w-fit">
          {MECHANISM_BY_ID[a.mechanism].label}
        </Badge>
      </CardHeader>
      <CardContent className="min-h-0 space-y-5 overflow-y-auto">
        <AnimalFacts animal={a} />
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
                    "flex w-full flex-col rounded-md px-2 py-1.5 text-left transition-colors hover:bg-muted",
                    hoverId === s.id && "bg-muted"
                  )}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium">{s.name}</span>
                    <LevelMeter level={s.level} />
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {s.country}
                    {s.species && ` · ${s.species}`}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <p className="border-t pt-4">
          <span className="text-xs text-muted-foreground">Quellen: </span>
          <SourceRefs ids={a.sourceIds} />
        </p>
      </CardContent>
    </Card>
  )
}

function SiteDetail({ site: s, onBack }: { site: AnimalSite; onBack: () => void }) {
  const animal = ANIMAL_BY_ID[s.animalId]
  const hotspot = s.hotspotId ? HOTSPOTS.find((h) => h.id === s.hotspotId) : undefined
  return (
    <Card>
      <CardHeader className="space-y-2">
        <Button variant="ghost" size="sm" className="-ml-2 w-fit" onClick={onBack}>
          <ArrowLeftIcon /> Zurück
        </Button>
        <CardTitle className="text-xl">{s.name}</CardTitle>
        <p className="text-sm text-muted-foreground">
          {s.country}
          {s.approx && " · Lage ungefähr"}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="gap-1.5">
            <AnimalSwatch animal={animal} size={10} />
            {s.species ?? animal.name}
          </Badge>
          <LevelMeter level={s.level} />
        </div>
        <CardDescription className="text-sm leading-relaxed text-foreground/80">{s.detail}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="border-t pt-4">
          <h3 className="mb-2 text-sm font-medium">{animal.name} weltweit</h3>
          <AnimalFacts animal={animal} />
        </div>
        {hotspot && (
          <div className="flex flex-wrap items-center gap-2 border-t pt-4">
            <span className="text-xs text-muted-foreground">Gefährlicher Ort:</span>
            <Badge variant="outline" className="gap-1" render={<Link to={`/globus?ort=${hotspot.id}`} />}>
              <MapPinIcon className="size-3" />
              {hotspot.name}
            </Badge>
          </div>
        )}
        <p className="border-t pt-4">
          <span className="text-xs text-muted-foreground">Quellen: </span>
          <SourceRefs ids={[...new Set([...s.sourceIds, ...animal.sourceIds])]} />
        </p>
      </CardContent>
    </Card>
  )
}
