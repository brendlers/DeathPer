import { ArrowLeftIcon, MapPinIcon, XIcon } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"
import { Globe, MarkerSwatch } from "@/components/Globe"
import { SourceRefs } from "@/components/SourceRefs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CAUSE_BY_ID } from "@/data/causes"
import { EVENT_KIND_BY_ID, EVENT_KINDS, EVENTS, type DisasterEvent, type EventKind } from "@/data/events"
import { EXPLOSIVES } from "@/data/explosives"
import { HOTSPOTS } from "@/data/hotspots"
import { PRODUCT_BY_ID } from "@/data/products"
import { formatDate, formatNumber } from "@/lib/format"
import { cn } from "@/lib/utils"
import { listParam, toggleInList, type UpdateParams } from "./helpers"
import { eventColor, eventDeathsLabel, eventHollow, eventPoint, eventYear } from "./points"
import { FilterChip } from "./shared"

const EXPLOSIVE_BY_ID = Object.fromEntries(EXPLOSIVES.map((e) => [e.id, e]))

function EventSwatch({ kind, size }: { kind: EventKind; size?: number }) {
  return (
    <MarkerSwatch
      shape={EVENT_KIND_BY_ID[kind].shape}
      color={eventColor(kind)}
      hollow={eventHollow(kind)}
      size={size}
    />
  )
}

const byDeaths = (a: DisasterEvent, b: DisasterEvent) =>
  (b.deaths?.best ?? -1) - (a.deaths?.best ?? -1) || a.date.localeCompare(b.date)

export function EventLayer({ params, update }: { params: URLSearchParams; update: UpdateParams }) {
  const [hoverId, setHoverId] = useState<string | null>(null)
  const filter = listParam(params, "art").filter((k) => k in EVENT_KIND_BY_ID) as EventKind[]
  const selected = EVENTS.find((e) => e.id === params.get("punkt")) ?? null
  const visible = EVENTS.filter((e) => filter.length === 0 || filter.includes(e.kind))

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {EVENT_KINDS.map((k) => (
          <FilterChip
            key={k.id}
            active={filter.includes(k.id)}
            onClick={() => update({ art: toggleInList(filter, k.id), punkt: null })}
            icon={<EventSwatch kind={k.id} />}
            count={EVENTS.filter((e) => e.kind === k.id).length}
          >
            {k.label}
          </FilterChip>
        ))}
        {filter.length > 0 && (
          <Button variant="ghost" size="sm" onClick={() => update({ art: null, punkt: null })}>
            <XIcon /> Filter zurücksetzen
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <Globe
            points={visible.map(eventPoint)}
            selectedId={selected?.id ?? null}
            highlightCountryIds={selected?.countryIds}
            hoverId={hoverId}
            onHover={setHoverId}
            onSelect={(id) => update({ punkt: id })}
            focus={selected ? [selected.lon, selected.lat] : null}
            legend={<EventLegend />}
            ariaLabel="Globus mit Katastrophen: Explosionen, Giftunfälle, Strahlenunfälle, Einstürze und Anschläge. Ziehen zum Drehen."
          />
          <div className="mt-2 sm:hidden">
            <EventLegend />
          </div>
        </div>

        {selected ? (
          <EventDetail event={selected} onBack={() => update({ punkt: null })} />
        ) : (
          <EventList
            events={visible}
            hoverId={hoverId}
            onHover={setHoverId}
            onSelect={(id) => update({ punkt: id })}
          />
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        Opferzahlen sind die amtlichen oder meistzitierten Angaben; bei großen Abweichungen steht
        die Spanne dabei. Bei Anschlägen nennt DeathPer Sprengstoffe nur mit Namen, nie Bauweise
        oder Menge.
      </p>
    </>
  )
}

function EventLegend() {
  return (
    <div className="w-fit rounded-lg border bg-background/80 px-2.5 py-1.5 text-xs backdrop-blur">
      <p className="mb-1 text-muted-foreground">Was geschah</p>
      <ul className="space-y-0.5">
        {EVENT_KINDS.map((k) => (
          <li key={k.id} className="flex items-center gap-1.5">
            <EventSwatch kind={k.id} />
            {k.label}
          </li>
        ))}
      </ul>
      <p className="mt-1 text-muted-foreground">Größe = Zahl der Toten</p>
    </div>
  )
}

function EventList({
  events,
  hoverId,
  onHover,
  onSelect,
}: {
  events: DisasterEvent[]
  hoverId: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
}) {
  const sorted = [...events].sort(byDeaths)
  return (
    <Card className="xl:max-h-180">
      <CardHeader>
        <CardTitle>{sorted.length} Katastrophen</CardTitle>
        <CardDescription>Nach Zahl der Toten sortiert</CardDescription>
      </CardHeader>
      <CardContent className="min-h-0 overflow-y-auto">
        <ol className="-mx-2 space-y-0.5">
          {sorted.map((e) => (
            <li key={e.id}>
              <button
                type="button"
                onClick={() => onSelect(e.id)}
                onMouseEnter={() => onHover(e.id)}
                onMouseLeave={() => onHover(null)}
                className={cn(
                  "flex w-full items-start gap-2.5 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-muted",
                  hoverId === e.id && "bg-muted"
                )}
              >
                <span className="pt-1">
                  <EventSwatch kind={e.kind} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{e.title}</span>
                  <span className="block text-xs text-muted-foreground">
                    {e.place} · {eventYear(e)}
                  </span>
                </span>
                <span className="shrink-0 pt-0.5 text-right text-sm tabular-nums">
                  {e.deaths ? formatNumber(e.deaths.best) : <span className="text-xs text-muted-foreground">–</span>}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}

function EventDetail({ event: e, onBack }: { event: DisasterEvent; onBack: () => void }) {
  const kind = EVENT_KIND_BY_ID[e.kind]
  const explosives = (e.explosiveIds ?? []).map((id) => EXPLOSIVE_BY_ID[id]).filter(Boolean)
  const products = (e.productIds ?? []).map((id) => PRODUCT_BY_ID[id]).filter(Boolean)
  const hotspot = e.hotspotId ? HOTSPOTS.find((h) => h.id === e.hotspotId) : undefined
  return (
    <Card>
      <CardHeader className="space-y-2">
        <Button variant="ghost" size="sm" className="-ml-2 w-fit" onClick={onBack}>
          <ArrowLeftIcon /> Alle Katastrophen
        </Button>
        <CardTitle className="text-xl">{e.title}</CardTitle>
        <p className="text-sm text-muted-foreground">
          {e.place}, {e.country} · {formatDate(e.date)}
          {e.approx && " · Lage ungefähr"}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="gap-1.5">
            <EventSwatch kind={e.kind} size={10} />
            {kind.label}
          </Badge>
          <Badge variant="outline">{CAUSE_BY_ID[e.cause].label}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        <div>
          <p className="text-2xl font-semibold tabular-nums">{eventDeathsLabel(e)}</p>
          {e.deathsNote && <p className="mt-1 text-xs text-muted-foreground">{e.deathsNote}</p>}
        </div>
        <p className="text-sm leading-relaxed">{e.summary}</p>

        {(explosives.length > 0 || products.length > 0) && (
          <div className="space-y-2 border-t pt-4">
            {explosives.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted-foreground">Sprengstoffe:</span>
                {explosives.map((x) => (
                  <Badge key={x.id} variant="secondary" render={<Link to={`/sprengstoff/${x.id}`} />}>
                    {x.name} →
                  </Badge>
                ))}
              </div>
            )}
            {products.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted-foreground">Produkte:</span>
                {products.map((p) => (
                  <Badge key={p.id} variant="secondary" render={<Link to={`/produkt/${p.id}`} />}>
                    {p.name} →
                  </Badge>
                ))}
              </div>
            )}
          </div>
        )}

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
          <SourceRefs ids={e.sourceIds} />
        </p>
      </CardContent>
    </Card>
  )
}
