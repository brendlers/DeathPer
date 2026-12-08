import type { ReactNode } from "react"
import { DANGER_BY_ID, type RegionDanger } from "@/data/hotspots"
import { LEVEL_LABEL } from "./helpers"
import { cn } from "@/lib/utils"

export function LevelMeter({ level }: { level: RegionDanger["level"] }) {
  return (
    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <span className="flex gap-0.5" aria-hidden>
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn("h-1.5 w-3 rounded-sm", i <= level ? "bg-foreground" : "bg-muted")}
          />
        ))}
      </span>
      {LEVEL_LABEL[level]}
    </span>
  )
}

/** Liste von Gefahren mit Symbol, Stufe und Erklärung, stärkste zuerst. */
export function DangerList({ dangers }: { dangers: RegionDanger[] }) {
  const sorted = [...dangers].sort((a, b) => b.level - a.level)
  return (
    <ul className="space-y-4">
      {sorted.map((d) => {
        const meta = DANGER_BY_ID[d.type]
        const Icon = meta.icon
        return (
          <li key={d.label} className="flex gap-3">
            <div
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-md border",
                d.level === 3 && "border-destructive/50 bg-destructive/10 text-destructive"
              )}
            >
              <Icon className="size-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-x-2">
                <p className="text-sm font-medium">{d.label}</p>
                <LevelMeter level={d.level} />
              </div>
              <p className="text-xs text-muted-foreground">{meta.label}</p>
              <p className="mt-1 text-sm">{d.detail}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/** Umschaltbarer Filter-Chip mit Symbol und Anzahl. */
export function FilterChip({
  active,
  onClick,
  icon,
  count,
  children,
}: {
  active: boolean
  onClick: () => void
  icon?: ReactNode
  count?: number
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors",
        active ? "border-foreground bg-foreground text-background" : "hover:bg-muted"
      )}
    >
      {icon}
      {children}
      {count !== undefined && (
        <span
          className={cn("text-xs tabular-nums", active ? "text-background/70" : "text-muted-foreground")}
        >
          {count}
        </span>
      )}
    </button>
  )
}

/** Zeile mit Beschriftung links und umbrechenden Chips rechts; auf schmalen Schirmen untereinander. */
export function ChipRow({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:gap-2">
      <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground sm:h-7.5 sm:w-36">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  )
}
