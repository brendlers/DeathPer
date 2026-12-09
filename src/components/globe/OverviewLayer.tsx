import { ArrowRightIcon } from "lucide-react"
import { useState } from "react"
import { Globe, MarkerSwatch } from "@/components/Globe"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { overviewHref, overviewPoints, POINT_LAYERS, POINT_TOTAL } from "./points"

const POINTS = overviewPoints()

/** Legende für die Übersicht: eine Form und Farbe pro Ebene. */
export function OverviewLegend({ className }: { className?: string }) {
  return (
    <div className={className ?? "w-fit rounded-lg border bg-background/80 px-2.5 py-1.5 text-xs backdrop-blur"}>
      <p className="mb-1 text-muted-foreground">{POINT_TOTAL} Punkte</p>
      <ul className="space-y-0.5">
        {POINT_LAYERS.map((l) => (
          <li key={l.id} className="flex items-center gap-1.5">
            <MarkerSwatch shape={l.shape} color={l.color} />
            {l.label}
            <span className="text-muted-foreground tabular-nums">{l.count}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Globus mit allen Punktebenen; ein Klick öffnet den Punkt in seiner Ebene. */
export function OverviewGlobe({ onOpen }: { onOpen: (href: string) => void }) {
  const [hoverId, setHoverId] = useState<string | null>(null)
  return (
    <Globe
      points={POINTS}
      selectedId={null}
      hoverId={hoverId}
      onHover={setHoverId}
      onSelect={(id) => onOpen(overviewHref(id))}
      focus={null}
      legend={<OverviewLegend />}
      ariaLabel={`Globus mit ${POINT_TOTAL} Punkten: gefährliche Orte, Katastrophen, Krankheitserreger, Rohstoffe und Wildtiere. Ziehen zum Drehen.`}
    />
  )
}

export function OverviewLayer({ onOpen }: { onOpen: (href: string) => void }) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
      <div className="min-w-0">
        <OverviewGlobe onOpen={onOpen} />
        <div className="mt-2 sm:hidden">
          <OverviewLegend />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{POINT_TOTAL} Punkte auf dem Globus</CardTitle>
          <CardDescription>
            Alle Ebenen auf einmal. Punkt anklicken öffnet ihn in seiner Ebene mit allen Details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="-mx-2 space-y-0.5">
            {POINT_LAYERS.map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => onOpen(`/globus?ebene=${l.id}`)}
                  className="flex w-full items-start gap-3 rounded-md px-2 py-2 text-left transition-colors hover:bg-muted"
                >
                  <span className="pt-1">
                    <MarkerSwatch shape={l.shape} color={l.color} size={14} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium">{l.label}</span>
                      <span className="text-sm tabular-nums">{l.count}</span>
                    </span>
                    <span className="block text-xs text-muted-foreground">{l.description}</span>
                  </span>
                  <ArrowRightIcon className="mt-1 size-4 shrink-0 text-muted-foreground" />
                </button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
