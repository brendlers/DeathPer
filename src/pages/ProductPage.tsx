import { GlobeIcon, TriangleAlertIcon } from "lucide-react"
import { lazy, Suspense, useState } from "react"
import { Link, useParams } from "react-router"
import { Calculator } from "@/components/Calculator"
import { CauseBadge, CauseBar } from "@/components/CauseBar"
import { ConfidenceBadge } from "@/components/ConfidenceBadge"
import { HazardPanel } from "@/components/HazardPanel"
import { SourceRefs } from "@/components/SourceRefs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CAUSE_BY_ID, PHASE_LABEL } from "@/data/causes"
import { PRODUCT_BY_ID, groupMembers } from "@/data/products"
import { REGION_PROFILES, THEME_BY_ID } from "@/data/regions"
import type { Phase, Product } from "@/data/types"
import { causeShares, productStats, verdict } from "@/lib/calc"
import { formatNumber, formatPercent, formatRange } from "@/lib/format"
import { NotFoundPage } from "./NotFoundPage"

// Einzelstoffe und Standorte erst bei Bedarf laden: die Datensätze sind groß
const ProductCrossLinks = lazy(() => import("@/components/ProductCrossLinks"))

export function ProductPage() {
  const { id } = useParams()
  const product = id ? PRODUCT_BY_ID[id] : undefined
  if (!product) return <NotFoundPage />

  const stats = productStats(product)

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm text-muted-foreground">
          <Link to="/entdecken" className="hover:text-foreground">
            Entdecken
          </Link>{" "}
          / {product.category}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">{product.name}</h1>
        <p className="max-w-3xl text-muted-foreground">{product.summary}</p>
        {product.groupId && PRODUCT_BY_ID[product.groupId] && (
          <p className="text-sm">
            Teil von{" "}
            <Link to={`/produkt/${product.groupId}`} className="font-medium underline">
              {PRODUCT_BY_ID[product.groupId].name}
            </Link>
            <span className="text-muted-foreground">: Die Toten sind dort mitgezählt.</span>
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <ConfidenceBadge value={product.confidence} />
          {product.tags.map((t) => (
            <Link key={t} to={`/entdecken?tags=${encodeURIComponent(t)}`}>
              <Badge variant="secondary">{t}</Badge>
            </Link>
          ))}
        </div>
      </header>

      <Alert>
        <TriangleAlertIcon />
        <AlertTitle>Schätzwerte</AlertTitle>
        <AlertDescription>
          Die Zahlen sind grobe Startwerte und noch nicht Zeile für Zeile gegen die Quellen
          geprüft. Achte auf die Spannen, nicht nur auf die beste Schätzung.
        </AlertDescription>
      </Alert>

      <Calculator key={product.id} product={product} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pro Jahr, weltweit</CardTitle>
            <CardDescription>Grundlage der Berechnung</CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="divide-y text-sm">
              <StatRow
                label={product.volumeLabel}
                value={`${formatNumber(product.annualVolume.best)} ${product.baseUnit}`}
                range={`${formatRange(product.annualVolume)} ${product.baseUnit}`}
                sources={product.volumeSourceIds}
              />
              {stats.hasSupply && (
                <StatRow
                  label="Tote bei der Beschaffung"
                  value={formatNumber(stats.perYear.beschaffung.best)}
                  range={formatRange(stats.perYear.beschaffung)}
                />
              )}
              {stats.hasUse && (
                <StatRow
                  label="Tote durch Nutzung"
                  value={formatNumber(stats.perYear.nutzung.best)}
                  range={formatRange(stats.perYear.nutzung)}
                />
              )}
            </dl>
          </CardContent>
        </Card>

        <CauseAnalysis product={product} />
      </div>

      <DeathTable product={product} />

      <GroupMembers product={product} />

      <Suspense fallback={null}>
        <ProductCrossLinks product={product} />
      </Suspense>

      {product.hazards && <HazardPanel hazards={product.hazards} />}

      <RegionLinks product={product} />

      {product.notes && product.notes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Hinweise zu den Daten</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {product.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function StatRow({
  label,
  value,
  range,
  sources,
}: {
  label: string
  value: string
  range: string
  sources?: string[]
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <dt>
        {label}
        {sources && (
          <div>
            <SourceRefs ids={sources} />
          </div>
        )}
      </dt>
      <dd className="text-right tabular-nums">
        <div className="font-medium">{value}</div>
        <div className="text-xs text-muted-foreground">{range}</div>
      </dd>
    </div>
  )
}

function CauseAnalysis({ product }: { product: Product }) {
  const v = verdict(product)
  const shares = causeShares(product)
  const stats = productStats(product)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ursachenanalyse</CardTitle>
        <CardDescription>Woran sterben die Menschen? Anteile der besten Schätzung.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="font-medium">{v.text}</p>
        <CauseBar shares={shares} showLegend />

        <div className="grid grid-cols-2 gap-3 text-sm">
          <ShareTile
            label="Produktgefahr"
            share={v.productHazard}
            contributing={v.productHazardContributing}
          />
          <ShareTile
            label="Beschaffungskriminalität"
            share={v.crime}
            contributing={v.crimeContributing}
          />
        </div>

        {stats.hasSupply && stats.hasUse && (
          <div className="space-y-3 border-t pt-4">
            {(["beschaffung", "nutzung"] as Phase[]).map((phase) => (
              <div key={phase} className="space-y-1.5">
                <p className="text-xs text-muted-foreground">{PHASE_LABEL[phase]}</p>
                <CauseBar shares={causeShares(product, phase)} size="sm" />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function ShareTile({
  label,
  share,
  contributing,
}: {
  label: string
  share: number
  contributing: number
}) {
  return (
    <div className="rounded-lg border p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-xl font-semibold tabular-nums">{formatPercent(share)}</p>
      <p className="text-xs text-muted-foreground">Hauptursache</p>
      {contributing > 0 && (
        <p className="mt-1 text-xs">
          + <span className="tabular-nums">{formatPercent(contributing)}</span> mitverursacht
        </p>
      )}
    </div>
  )
}

function DeathTable({ product }: { product: Product }) {
  const [phase, setPhase] = useState<"alle" | Phase>("alle")
  const stats = productStats(product)
  const entries = product.deaths.filter((d) => phase === "alle" || d.phase === phase)

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <CardTitle>Todesursachen im Detail</CardTitle>
          <CardDescription>Tote pro Jahr weltweit</CardDescription>
        </div>
        {stats.hasSupply && stats.hasUse && (
          <Tabs value={phase} onValueChange={(v) => setPhase(v as typeof phase)}>
            <TabsList>
              <TabsTrigger value="alle">Alle</TabsTrigger>
              <TabsTrigger value="beschaffung">Beschaffung</TabsTrigger>
              <TabsTrigger value="nutzung">Nutzung</TabsTrigger>
            </TabsList>
          </Tabs>
        )}
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ursache</TableHead>
              <TableHead>Phase</TableHead>
              <TableHead>Kategorie</TableHead>
              <TableHead className="text-right">Beste Schätzung</TableHead>
              <TableHead className="text-right">Spanne</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {entries.map((d) => (
              <TableRow key={d.id} className="align-top">
                <TableCell className="max-w-md whitespace-normal">
                  <div className="font-medium">{d.label}</div>
                  {d.region && <div className="text-xs text-muted-foreground">{d.region}</div>}
                  {d.note && <div className="mt-1 text-xs text-muted-foreground">{d.note}</div>}
                  <div className="mt-1">
                    <SourceRefs ids={d.sourceIds} />
                  </div>
                </TableCell>
                <TableCell>{PHASE_LABEL[d.phase]}</TableCell>
                <TableCell className="whitespace-normal">
                  <CauseBadge cause={d.cause} />
                  {d.contributing && (
                    <div className="mt-1 text-xs text-muted-foreground">
                      begünstigt durch{" "}
                      {d.contributing.map((c) => CAUSE_BY_ID[c].label).join(", ")}
                    </div>
                  )}
                </TableCell>
                <TableCell className="text-right font-medium tabular-nums">
                  {d.perYear ? formatNumber(d.perYear.best) : "nicht beziffert"}
                </TableCell>
                <TableCell className="text-right text-muted-foreground tabular-nums">
                  {d.perYear ? formatRange(d.perYear) : "–"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function GroupMembers({ product }: { product: Product }) {
  const members = groupMembers(product.id)
  if (members.length === 0) return null
  const rows = members
    .map((m) => ({ m, perYear: productStats(m).perYear.gesamt }))
    .sort((a, b) => b.perYear.best - a.perYear.best)
  return (
    <Card>
      <CardHeader>
        <CardTitle>Einzelne Wirkstoffe</CardTitle>
        <CardDescription>
          Mit Gefahren- und Sicherheitshinweisen. Die Zahlen sind grobe Anteile und ergeben
          zusammen nicht die Gesamtsumme.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Wirkstoff</TableHead>
              <TableHead>Signalwort</TableHead>
              <TableHead className="text-right">Tote pro Jahr</TableHead>
              <TableHead className="text-right">Spanne</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(({ m, perYear }) => (
              <TableRow key={m.id}>
                <TableCell className="whitespace-normal">
                  <Link to={`/produkt/${m.id}`} className="font-medium hover:underline">
                    {m.name}
                  </Link>
                  <div className="text-xs text-muted-foreground">
                    {m.tags.filter((t) => ["Herbizid", "Insektizid", "Fungizid", "Begasungsmittel", "EU-verboten"].includes(t)).join(" · ")}
                  </div>
                </TableCell>
                <TableCell>{m.hazards?.signalWord ?? "–"}</TableCell>
                <TableCell className="text-right font-medium tabular-nums">
                  {perYear.best > 0 ? formatNumber(perYear.best) : "nicht beziffert"}
                </TableCell>
                <TableCell className="text-right text-muted-foreground tabular-nums">
                  {perYear.best > 0 ? formatRange(perYear) : "–"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function RegionLinks({ product }: { product: Product }) {
  const ids = new Set([
    product.id,
    ...(product.groupId ? [product.groupId] : []),
    ...groupMembers(product.id).map((m) => m.id),
  ])
  const regions = REGION_PROFILES.filter((r) => r.productIds?.some((id) => ids.has(id)))
  if (regions.length === 0) return null
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GlobeIcon className="size-4" /> Regionale Unterschiede
        </CardTitle>
        <CardDescription>Länder, in denen {product.name} die Lage prägt oder eine Rolle spielt</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {regions.map((r) => (
          <Badge
            key={`${r.theme}-${r.countryId}`}
            variant="outline"
            render={<Link to={`/globus?ebene=${r.theme}&land=${r.countryId}`} />}
          >
            {r.country}
            <span className="text-muted-foreground">· {THEME_BY_ID[r.theme].label}</span>
          </Badge>
        ))}
      </CardContent>
    </Card>
  )
}
