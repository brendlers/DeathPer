import { NavLink } from "react-router"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CATEGORIES, PRODUCTS } from "@/data/products"
import { productStats } from "@/lib/calc"
import { formatNumber } from "@/lib/format"
import { cn } from "@/lib/utils"

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <ScrollArea className="h-full">
      <div className="space-y-6 p-4">
        {CATEGORIES.map((cat) => (
          <div key={cat}>
            <h2 className="mb-2 px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {cat}
            </h2>
            <ul className="space-y-0.5">
              {PRODUCTS.filter((p) => p.category === cat).map((p) => {
                const perYear = productStats(p).perYear.gesamt.best
                return (
                  <li key={p.id}>
                    <NavLink
                      to={`/produkt/${p.id}`}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted",
                          isActive && "bg-muted font-medium"
                        )
                      }
                    >
                      <span>{p.name}</span>
                      <span
                        className="text-xs text-muted-foreground tabular-nums"
                        title="Tote pro Jahr (beste Schätzung)"
                      >
                        {perYear > 0 ? `${formatNumber(perYear)}/J.` : "–"}
                      </span>
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
