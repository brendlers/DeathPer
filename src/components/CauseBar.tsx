import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { CAUSES, CAUSE_BY_ID } from "@/data/causes"
import type { CauseShare } from "@/lib/calc"
import { formatNumber, formatPercent } from "@/lib/format"
import { cn } from "@/lib/utils"

/**
 * Gestapelter Balken der Todesursachen (Anteile der besten Schätzung).
 * Farben folgen der festen Ursachen-Reihenfolge, Segmente durch 2px-Lücken getrennt.
 */
export function CauseBar({
  shares,
  size = "md",
  showLegend = false,
}: {
  shares: CauseShare[]
  size?: "sm" | "md"
  showLegend?: boolean
}) {
  if (shares.length === 0) {
    return <p className="text-xs text-muted-foreground">Keine bezifferten Todesfälle</p>
  }

  return (
    <div className="space-y-2">
      <div
        className={cn("flex w-full gap-0.5", size === "sm" ? "h-2" : "h-4")}
        role="img"
        aria-label={shares
          .map((s) => `${CAUSE_BY_ID[s.cause].label} ${formatPercent(s.share)}`)
          .join(", ")}
      >
        {shares.map((s, i) => {
          const meta = CAUSE_BY_ID[s.cause]
          return (
            <Tooltip key={s.cause}>
              <TooltipTrigger
                render={
                  <div
                    className={cn(
                      "h-full min-w-1 transition-opacity hover:opacity-80",
                      i === 0 && "rounded-l-sm",
                      i === shares.length - 1 && "rounded-r-sm"
                    )}
                    style={{ width: `${s.share * 100}%`, background: meta.colorVar }}
                  />
                }
              />
              <TooltipContent>
                <span className="font-medium">{meta.label}</span>: {formatPercent(s.share)} (
                {formatNumber(s.deaths)} Tote/Jahr)
              </TooltipContent>
            </Tooltip>
          )
        })}
      </div>

      {showLegend && (
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
          {shares.map((s) => (
            <li key={s.cause} className="flex items-center gap-1.5">
              <span
                className="size-2.5 rounded-sm"
                style={{ background: CAUSE_BY_ID[s.cause].colorVar }}
              />
              <span>{CAUSE_BY_ID[s.cause].label}</span>
              <span className="text-muted-foreground tabular-nums">{formatPercent(s.share)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function CauseBadge({ cause }: { cause: CauseShare["cause"] }) {
  const meta = CAUSE_BY_ID[cause]
  return (
    <span className="inline-flex items-center gap-1.5 text-xs whitespace-nowrap">
      <span className="size-2 rounded-sm" style={{ background: meta.colorVar }} />
      {meta.label}
    </span>
  )
}

/** Legende aller Ursachenkategorien (für Ansichten mit mehreren kleinen Balken). */
export function CauseLegend() {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
      {CAUSES.map((c) => (
        <li key={c.id} className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm" style={{ background: c.colorVar }} />
          {c.label}
        </li>
      ))}
    </ul>
  )
}
