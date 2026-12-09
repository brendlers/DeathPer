import { useEffect, useRef } from "react"
import { NavLink, useLocation } from "react-router"
import { ScrollArea } from "@/components/ui/scroll-area"
import { EXPLOSIVES } from "@/data/explosives"
import { PATHOGENS } from "@/data/pathogens"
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
              {cat === "Sprengstoffe" && (
                <li>
                  <NavLink to="/sprengstoffe" end onClick={onNavigate} className={itemClass}>
                    Alle im Überblick
                  </NavLink>
                </li>
              )}
              {PRODUCTS.filter((p) => p.category === cat).map((p) => {
                const perYear = productStats(p).perYear.gesamt.best
                return (
                  <li key={p.id}>
                    <NavLink
                      to={`/produkt/${p.id}`}
                      onClick={onNavigate}
                      className={itemClass}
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
              {/* Einzelne Sprengstoffe auf derselben Ebene wie die Produkte, alphabetisch */}
              {cat === "Sprengstoffe" &&
                EXPLOSIVES_SORTED.map((e) => (
                  <li key={e.id}>
                    <NavLink to={`/sprengstoff/${e.id}`} onClick={onNavigate} className={itemClass}>
                      {e.name}
                    </NavLink>
                  </li>
                ))}
            </ul>
          </div>
        ))}

        {/* Krankheitserreger: eigene Kategorie, Übersicht zuerst, dann die Erreger alphabetisch */}
        <div>
          <h2 className="mb-2 px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Krankheitserreger
          </h2>
          <ul className="space-y-0.5">
            <li>
              <NavLink to="/erreger" end onClick={onNavigate} className={itemClass}>
                Alle im Überblick
              </NavLink>
            </li>
            {PATHOGENS_SORTED.map((p) => (
              <li key={p.id}>
                <NavLink to={`/erreger/${p.id}`} onClick={onNavigate} className={itemClass}>
                  <span>{p.name}</span>
                  <span
                    className="text-xs text-muted-foreground tabular-nums"
                    title="Tote pro Jahr (beste Schätzung)"
                  >
                    {p.deathsPerYear && p.deathsPerYear.best > 0
                      ? `${formatNumber(p.deathsPerYear.best)}/J.`
                      : "–"}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ScrollArea>
  )
}

const itemClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted",
    isActive && "bg-muted font-medium"
  )

const EXPLOSIVES_SORTED = [...EXPLOSIVES].sort((a, b) => a.name.localeCompare(b.name, "de"))
const PATHOGENS_SORTED = [...PATHOGENS].sort((a, b) => a.name.localeCompare(b.name, "de"))
