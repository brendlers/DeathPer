import { useEffect, useRef } from "react"
import { NavLink, useLocation } from "react-router"
import { ScrollArea } from "@/components/ui/scroll-area"
import { EXPLOSIVES, ROLE_META, type ExplosiveRole } from "@/data/explosives"
import { CATEGORIES, PRODUCTS } from "@/data/products"
import { productStats } from "@/lib/calc"
import { formatNumber } from "@/lib/format"
import { cn } from "@/lib/utils"

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()

  // Aktiven Eintrag ins Bild holen, wenn er außerhalb liegt (nur die Leiste scrollt, nicht die Seite)
  useEffect(() => {
    const active = ref.current?.querySelector<HTMLElement>('[aria-current="page"]')
    const viewport = active?.closest<HTMLElement>('[data-slot="scroll-area-viewport"]')
    if (!active || !viewport) return
    const a = active.getBoundingClientRect()
    const v = viewport.getBoundingClientRect()
    if (a.top < v.top || a.bottom > v.bottom) {
      viewport.scrollTop += a.top - v.top - v.height / 2 + a.height / 2
    }
  }, [pathname])

  return (
    <ScrollArea className="h-full">
      <div ref={ref} className="space-y-6 p-4">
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
            {cat === "Sprengstoffe" && <ExplosiveNav onNavigate={onNavigate} />}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "block rounded-md px-2 py-1 text-sm transition-colors hover:bg-muted",
    isActive && "bg-muted font-medium"
  )

/** Einzelne Sprengstoffe unter der Kategorie, nach Typ gruppiert. */
function ExplosiveNav({ onNavigate }: { onNavigate?: () => void }) {
  const roles = Object.keys(ROLE_META) as ExplosiveRole[]
  return (
    <div className="mt-3 ml-2 space-y-3 border-l pl-2">
      <NavLink
        to="/sprengstoffe"
        end
        onClick={onNavigate}
        className={({ isActive }) =>
          cn(
            "flex items-center justify-between rounded-md px-2 py-1 text-sm transition-colors hover:bg-muted",
            isActive ? "bg-muted font-medium" : "text-muted-foreground"
          )
        }
      >
        <span>Alle {EXPLOSIVES.length} Stoffe im Überblick</span>
      </NavLink>
      {roles.map((r) => {
        const members = EXPLOSIVES.filter((e) => e.role === r)
        if (members.length === 0) return null
        return (
          <div key={r}>
            <h3 className="mb-0.5 px-2 text-[11px] text-muted-foreground">{ROLE_META[r].label}</h3>
            <ul className="space-y-0.5">
              {members.map((e) => (
                <li key={e.id}>
                  <NavLink to={`/sprengstoff/${e.id}`} onClick={onNavigate} className={linkClass}>
                    {e.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}
