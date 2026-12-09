import { ArrowLeftIcon, MapPinIcon, XIcon } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"
import { Globe, MarkerSwatch, type GlobePoint } from "@/components/Globe"
import { SourceRefs } from "@/components/SourceRefs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { HOTSPOTS } from "@/data/hotspots"
import {
  COMMODITIES,
  COMMODITY_BY_ID,
  KIND_BY_ID,
  MINING_SITES,
  SITE_KINDS,
  STATUS_LABEL,
  type CommodityId,
  type MiningSite,
  type SiteKind,
} from "@/data/mines"
import { PRODUCT_BY_ID } from "@/data/products"
import { cn } from "@/lib/utils"
import { listParam, toggleInList, type UpdateParams } from "./helpers"
import { ChipRow, DangerList, FilterChip } from "./shared"

const kindColor = (kind: SiteKind) => `var(--region-${KIND_BY_ID[kind].slot})`

/** Rohstoff, nach dem ein Standort eingeordnet wird: der erste, der zum Filter passt. */
function primaryCommodity(m: MiningSite, filter: CommodityId[]): CommodityId {
  return m.commodities.find((c) => filter.includes(c)) ?? m.commodities[0]
}

function SiteSwatch({ site, commodity, size }: { site: MiningSite; commodity: CommodityId; size?: number }) {
  return (
    <MarkerSwatch
      shape={COMMODITY_BY_ID[commodity].shape}
      color={kindColor(site.kind)}
      hollow={site.status !== "aktiv"}
      size={size}
    />
  )
}

function minePoint(m: MiningSite, filter: CommodityId[]): GlobePoint {
  const commodity = primaryCommodity(m, filter)
  return {
    id: m.id,
    lon: m.lon,
    lat: m.lat,
    r: 5,
    color: kindColor(m.kind),
    shape: COMMODITY_BY_ID[commodity].shape,
    hollow: m.status !== "aktiv",
    z: m.status === "aktiv" ? 1 : 0,
    label: `${m.name}, ${m.commodities.map((c) => COMMODITY_BY_ID[c].label).join(", ")}, ${KIND_BY_ID[m.kind].label}`,
    tooltip: (
      <>
        <p className="font-medium">{m.name}</p>
        <p className="text-muted-foreground">{m.country}</p>
        <p className="mt-1">
          {m.commodities.map((c) => COMMODITY_BY_ID[c].label).join(", ")} ·{" "}
          {KIND_BY_ID[m.kind].label}
          {m.status !== "aktiv" && ` · ${STATUS_LABEL[m.status]}`}
        </p>
      </>
    ),
  }
}

export function MiningLayer({ params, update }: { params: URLSearchParams; update: UpdateParams }) {
  const [hoverId, setHoverId] = useState<string | null>(null)
  const commodities = listParam(params, "rohstoff") as CommodityId[]
  const kinds = listParam(params, "art") as SiteKind[]
  const selected = MINING_SITES.find((m) => m.id === params.get("punkt")) ?? null

  const visible = MINING_SITES.filter(
    (m) =>
      (commodities.length === 0 || m.commodities.some((c) => commodities.includes(c))) &&
      (kinds.length === 0 || kinds.includes(m.kind))
  )

  return (
    <>
      <div className="space-y-2">
        <ChipRow label="Rohstoff">
          {COMMODITIES.map((c) => (
            <FilterChip
              key={c.id}
              active={commodities.includes(c.id)}
              onClick={() => update({ rohstoff: toggleInList(commodities, c.id), punkt: null })}
              icon={<MarkerSwatch shape={c.shape} color="currentColor" />}
              count={MINING_SITES.filter((m) => m.commodities.includes(c.id)).length}
            >
              {c.label}
            </FilterChip>
          ))}
        </ChipRow>
        <ChipRow label="Art">
          {SITE_KINDS.map((k) => (
            <FilterChip
              key={k.id}
              active={kinds.includes(k.id)}
              onClick={() => update({ art: toggleInList(kinds, k.id), punkt: null })}
              icon={<MarkerSwatch color={kindColor(k.id)} />}
              count={MINING_SITES.filter((m) => m.kind === k.id).length}
            >
              {k.label}
            </FilterChip>
          ))}
          {(commodities.length > 0 || kinds.length > 0) && (
            <Button variant="ghost" size="sm" onClick={() => update({ rohstoff: null, art: null })}>
              <XIcon /> Filter zurücksetzen
            </Button>
          )}
        </ChipRow>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <Globe
            points={visible.map((m) => minePoint(m, commodities))}
            selectedId={selected?.id ?? null}
            highlightCountryIds={selected?.countryIds}
            hoverId={hoverId}
            onHover={setHoverId}
            onSelect={(id) => update({ punkt: id })}
            focus={selected ? [selected.lon, selected.lat] : null}
            legend={<MiningLegend />}
            ariaLabel="Globus mit Abbaugebieten und Industriestandorten für Gold, Silber, Diamanten, Seltene Erden und Kobalt. Ziehen zum Drehen."
          />
          <div className="mt-2 sm:hidden">
            <MiningLegend />
          </div>
        </div>

        {selected ? (
          <SiteDetail site={selected} onBack={() => update({ punkt: null })} />
        ) : (
          <SiteList
            sites={visible}
            filter={commodities}
            hoverId={hoverId}
            onHover={setHoverId}
            onSelect={(id) => update({ punkt: id })}
          />
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        Auswahl der bekanntesten und gefährlichsten Standorte, keine vollständige Liste. Förderzahlen
        schwanken von Jahr zu Jahr; Angaben zu Unglücken mit Jahr. Bei „Lage ungefähr“ zeigt der Punkt
        nur auf die Region.
      </p>
    </>
  )
}

function MiningLegend() {
  return (
    <div className="w-fit rounded-lg border bg-background/80 px-2.5 py-1.5 text-xs backdrop-blur">
      <p className="mb-1 text-muted-foreground">Form = Rohstoff, Farbe = Art</p>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-0.5">
        {COMMODITIES.map((c) => (
          <li key={c.id} className="flex items-center gap-1.5">
            <MarkerSwatch shape={c.shape} color="var(--muted-foreground)" />
            {c.label}
          </li>
        ))}
        {SITE_KINDS.map((k) => (
          <li key={k.id} className="col-span-2 flex items-center gap-1.5">
            <MarkerSwatch color={kindColor(k.id)} />
            {k.label}
          </li>
        ))}
        <li className="col-span-2 flex items-center gap-1.5">
          <MarkerSwatch color="var(--muted-foreground)" hollow />
          Ring: stillgelegt, historisch oder geplant
        </li>
      </ul>
    </div>
  )
}

function SiteList({
  sites,
  filter,
  hoverId,
  onHover,
  onSelect,
}: {
  sites: MiningSite[]
  filter: CommodityId[]
  hoverId: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
}) {
  const kindOrder = SITE_KINDS.map((k) => k.id)
  return (
    <Card className="xl:max-h-180">
      <CardHeader>
        <CardTitle>{sites.length} Standorte</CardTitle>
        <CardDescription>Nach Rohstoff und Art sortiert</CardDescription>
      </CardHeader>
      <CardContent className="min-h-0 space-y-5 overflow-y-auto">
        {COMMODITIES.map((c) => {
          const members = sites
            .filter((m) => primaryCommodity(m, filter) === c.id)
            .sort(
              (a, b) =>
                kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind) || a.name.localeCompare(b.name, "de")
            )
          if (members.length === 0) return null
          return (
            <section key={c.id}>
              <h3 className="flex items-center gap-2 text-sm font-medium">
                <MarkerSwatch shape={c.shape} color="var(--muted-foreground)" />
                {c.label}
              </h3>
              <p className="mt-0.5 mb-1.5 text-xs text-muted-foreground">{c.uses}</p>
              <ul className="-mx-2 space-y-0.5">
                {members.map((m) => (
                  <li key={m.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(m.id)}
                      onMouseEnter={() => onHover(m.id)}
                      onMouseLeave={() => onHover(null)}
                      className={cn(
                        "flex w-full items-start gap-2.5 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-muted",
                        hoverId === m.id && "bg-muted"
                      )}
                    >
                      <span className="pt-1">
                        <SiteSwatch site={m} commodity={c.id} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium">{m.name}</span>
                        <span className="block text-xs text-muted-foreground">
                          {m.country} · {KIND_BY_ID[m.kind].label}
                          {m.status !== "aktiv" && ` · ${STATUS_LABEL[m.status]}`}
                        </span>
                      </span>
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

function SiteDetail({ site: m, onBack }: { site: MiningSite; onBack: () => void }) {
  const products = m.commodities.map((c) => PRODUCT_BY_ID[COMMODITY_BY_ID[c].productId]).filter(Boolean)
  const hotspot = m.hotspotId ? HOTSPOTS.find((h) => h.id === m.hotspotId) : undefined
  const facts: [string, string][] = [
    ["Betreiber", m.operator ?? ""],
    ["Verfahren", m.method ?? ""],
    ["Bedeutung", m.output ?? ""],
  ].filter((f): f is [string, string] => !!f[1])

  return (
    <Card>
      <CardHeader className="space-y-2">
        <Button variant="ghost" size="sm" className="-ml-2 w-fit" onClick={onBack}>
          <ArrowLeftIcon /> Alle Standorte
        </Button>
        <CardTitle className="text-xl">{m.name}</CardTitle>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>
            {m.country}
            {m.approx && " · Lage ungefähr"}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {m.commodities.map((c) => (
            <Badge key={c} variant="outline" className="gap-1.5">
              <SiteSwatch site={m} commodity={c} size={10} />
              {COMMODITY_BY_ID[c].label}
            </Badge>
          ))}
          <Badge variant="secondary">{KIND_BY_ID[m.kind].label}</Badge>
          {m.status !== "aktiv" && <Badge variant="outline">{STATUS_LABEL[m.status]}</Badge>}
        </div>
        <CardDescription className="text-sm leading-relaxed text-foreground/80">{m.summary}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {facts.length > 0 && (
          <dl className="divide-y text-sm">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-2 py-1.5">
                <dt className="text-muted-foreground">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}

        <div>
          <h3 className="mb-1 text-sm font-medium">Wohin es geht</h3>
          <ul className="list-disc space-y-0.5 pl-5 text-sm">
            {(m.uses ?? m.commodities.map((c) => COMMODITY_BY_ID[c].uses)).map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </div>

        {m.dangers.length > 0 && (
          <div className="border-t pt-4">
            <h3 className="mb-3 text-sm font-medium">Was hier tötet oder vergiftet</h3>
            <DangerList dangers={m.dangers} />
          </div>
        )}

        {(products.length > 0 || hotspot) && (
          <div className="flex flex-wrap items-center gap-2 border-t pt-4">
            {products.map((p) => (
              <Badge key={p.id} variant="secondary" render={<Link to={`/produkt/${p.id}`} />}>
                {p.name} →
              </Badge>
            ))}
            {hotspot && (
              <Badge variant="outline" className="gap-1" render={<Link to={`/globus?ort=${hotspot.id}`} />}>
                <MapPinIcon className="size-3" />
                {hotspot.name}
              </Badge>
            )}
          </div>
        )}

        <p className="border-t pt-4">
          <span className="text-xs text-muted-foreground">Quellen: </span>
          <SourceRefs ids={m.sourceIds} />
        </p>
      </CardContent>
    </Card>
  )
}
