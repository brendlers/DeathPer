import { ArrowDownIcon } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"
import { CauseBar, CauseLegend } from "@/components/CauseBar"
import { ConfidenceBadge } from "@/components/ConfidenceBadge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { CAUSE_BY_ID } from "@/data/causes"
import { PRODUCT_BY_ID, PRODUCTS } from "@/data/products"
import { causeShares, productStats, verdict } from "@/lib/calc"
import { formatNumber } from "@/lib/format"
import { cn } from "@/lib/utils"

type SortKey = "gesamt" | "beschaffung" | "nutzung"

function SortHead({
  k,
  label,
  sort,
  onSort,
}: {
  k: SortKey
  label: string
  sort: SortKey
  onSort: (k: SortKey) => void
}) {
  return (
    <TableHead className="text-right">
      <button
        type="button"
        onClick={() => onSort(k)}
        className={cn("inline-flex items-center gap-1 hover:text-foreground", sort === k && "text-foreground")}
      >
        {label}
        {sort === k && <ArrowDownIcon className="size-3" />}
      </button>
    </TableHead>
  )
}

export function ComparePage() {
  const [sort, setSort] = useState<SortKey>("gesamt")

  const rows = PRODUCTS.map((p) => ({ p, stats: productStats(p), v: verdict(p) })).sort(
    (a, b) => b.stats.perYear[sort].best - a.stats.perYear[sort].best
  )

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Vergleich</h1>
        <p className="max-w-2xl text-muted-foreground">
          Alle Produkte nebeneinander. Weil die Einheiten verschieden sind (Karat, Zigarette, Liter),
          vergleicht diese Ansicht die absoluten Todeszahlen pro Jahr und die Hauptursache.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Tote pro Jahr, beste Schätzung</CardTitle>
          <CardDescription>Spaltenkopf anklicken zum Sortieren</CardDescription>
          <div className="pt-2">
            <CauseLegend />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produkt</TableHead>
                <SortHead k="beschaffung" label="Beschaffung" sort={sort} onSort={setSort} />
                <SortHead k="nutzung" label="Nutzung" sort={sort} onSort={setSort} />
                <SortHead k="gesamt" label="Gesamt" sort={sort} onSort={setSort} />
                <TableHead className="w-56">Ursachen</TableHead>
                <TableHead>Hauptursache</TableHead>
                <TableHead>Datenlage</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map(({ p, stats, v }) => (
                <TableRow key={p.id}>
                  <TableCell>
                    <Link to={`/produkt/${p.id}`} className="font-medium hover:underline">
                      {p.name}
                    </Link>
                    <div className="text-xs text-muted-foreground">
                      {p.category}
                      {p.groupId && PRODUCT_BY_ID[p.groupId] && (
                        <> · in „{PRODUCT_BY_ID[p.groupId].name}“ enthalten</>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {stats.hasSupply ? formatNumber(stats.perYear.beschaffung.best) : "–"}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {stats.hasUse ? formatNumber(stats.perYear.nutzung.best) : "–"}
                  </TableCell>
                  <TableCell className="text-right font-medium tabular-nums">
                    {stats.perYear.gesamt.best > 0 ? formatNumber(stats.perYear.gesamt.best) : "–"}
                  </TableCell>
                  <TableCell>
                    <CauseBar shares={causeShares(p)} size="sm" />
                  </TableCell>
                  <TableCell className="text-sm">
                    {v.dominant ? CAUSE_BY_ID[v.dominant.cause].label : "–"}
                  </TableCell>
                  <TableCell>
                    <ConfidenceBadge value={p.confidence} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
