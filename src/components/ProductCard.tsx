import { Link } from "react-router"
import { CauseBar } from "@/components/CauseBar"
import { ConfidenceBadge } from "@/components/ConfidenceBadge"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Product } from "@/data/types"
import { causeShares, productStats } from "@/lib/calc"
import { formatInverse, formatNumber } from "@/lib/format"

export function ProductCard({ product, activeTags }: { product: Product; activeTags: string[] }) {
  const stats = productStats(product)
  const unit = product.units.find((u) => u.id === product.defaultUnitId) ?? product.units[0]
  const perUnit = stats.perBaseUnit.gesamt.best * unit.factor

  return (
    <Link to={`/produkt/${product.id}`} className="group block">
      <Card className="h-full transition-colors group-hover:bg-muted/40">
        <CardHeader>
          <CardDescription>{product.category}</CardDescription>
          <CardTitle className="text-lg">{product.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-2xl font-semibold tracking-tight tabular-nums">
              {stats.perYear.gesamt.best > 0 ? formatNumber(stats.perYear.gesamt.best) : "–"}
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                {stats.perYear.gesamt.best > 0 ? "Tote pro Jahr" : "Tote nicht beziffert"}
              </span>
            </p>
            {perUnit > 0 && (
              <p className="text-sm text-muted-foreground">
                1 Toter pro {formatInverse(perUnit)} {unit.label}
              </p>
            )}
          </div>
          <CauseBar shares={causeShares(product)} size="sm" />
          <div className="flex flex-wrap gap-1">
            {product.tags.map((t) => (
              <Badge key={t} variant={activeTags.includes(t) ? "default" : "secondary"}>
                {t}
              </Badge>
            ))}
          </div>
          <ConfidenceBadge value={product.confidence} />
        </CardContent>
      </Card>
    </Link>
  )
}
