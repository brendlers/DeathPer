import { MountainIcon } from "lucide-react"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Phase, Product, Range } from "@/data/types"
import { productStats, scaleRange } from "@/lib/calc"
import { formatInverse, formatNumber, formatRange } from "@/lib/format"

export function Calculator({ product }: { product: Product }) {
  const [unitId, setUnitId] = useState(product.defaultUnitId)
  const [qtyText, setQtyText] = useState("1")

  const unit = product.units.find((u) => u.id === unitId) ?? product.units[0]
  const qty = Math.max(0, Number(qtyText.replace(",", ".")) || 0)
  const baseAmount = qty * unit.factor
  const stats = productStats(product)

  const rows: { key: Phase | "gesamt"; label: string; show: boolean }[] = [
    { key: "beschaffung", label: "Tote bei der Beschaffung", show: stats.hasSupply },
    { key: "nutzung", label: "Tote durch Nutzung", show: stats.hasUse },
    { key: "gesamt", label: "Gesamt", show: stats.hasSupply && stats.hasUse },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Rechner</CardTitle>
        <CardDescription>
          Wie viele Todesfälle entfallen statistisch auf eine bestimmte Menge?
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-wrap items-end gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="qty">Menge</Label>
            <Input
              id="qty"
              inputMode="decimal"
              className="w-28 tabular-nums"
              value={qtyText}
              onChange={(e) => setQtyText(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Einheit</Label>
            <Select
              items={product.units.map((u) => ({ value: u.id, label: u.label }))}
              value={unitId}
              onValueChange={(v) => v && setUnitId(v)}
            >
              <SelectTrigger className="min-w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {product.units.map((u) => (
                  <SelectItem key={u.id} value={u.id}>
                    {u.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {unit.note && <p className="pb-2 text-xs text-muted-foreground">{unit.note}</p>}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {rows
            .filter((r) => r.show)
            .map((r) => (
              <ResultTile
                key={r.key}
                label={r.label}
                deaths={scaleRange(stats.perBaseUnit[r.key], baseAmount)}
                perUnit={stats.perBaseUnit[r.key].best * unit.factor}
                unitLabel={unit.label}
                emphasized={r.key === "gesamt" || rows.filter((x) => x.show).length === 1}
              />
            ))}
        </div>

        {product.extraction && (
          <div className="flex items-start gap-3 rounded-lg border p-3 text-sm">
            <MountainIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <p>
              Für diese Menge werden etwa{" "}
              <strong className="tabular-nums">
                {formatNumber(product.extraction.tonnesPerBaseUnit.best * baseAmount)} t
              </strong>{" "}
              {product.extraction.label} bewegt{" "}
              <span className="text-muted-foreground">
                (Spanne {formatRange(scaleRange(product.extraction.tonnesPerBaseUnit, baseAmount))}{" "}
                t)
              </span>
              .
            </p>
          </div>
        )}

        {stats.unquantified > 0 && (
          <p className="text-xs text-muted-foreground">
            {stats.unquantified} bekannte Todesursache{stats.unquantified > 1 ? "n sind" : " ist"}{" "}
            nicht bezifferbar. Die Werte sind daher eine Untergrenze.
          </p>
        )}
      </CardContent>
    </Card>
  )
}

function ResultTile({
  label,
  deaths,
  perUnit,
  unitLabel,
  emphasized,
}: {
  label: string
  deaths: Range
  perUnit: number
  unitLabel: string
  emphasized: boolean
}) {
  return (
    <div className={emphasized ? "rounded-lg border bg-muted/50 p-4" : "rounded-lg border p-4"}>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
        {formatNumber(deaths.best)}
      </p>
      <p className="text-xs text-muted-foreground tabular-nums">Spanne {formatRange(deaths)}</p>
      {perUnit > 0 && (
        <p className="mt-3 text-sm">
          1 Toter pro <span className="font-medium tabular-nums">{formatInverse(perUnit)}</span>{" "}
          {unitLabel}
        </p>
      )}
    </div>
  )
}
