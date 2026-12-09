import { Link } from "react-router"
import { TRANSMISSION_ICON } from "@/components/pathogen-icons"
import { SourceRefs } from "@/components/SourceRefs"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import {
  KIND_META,
  PATHOGEN_BY_ID,
  RISK_GROUP_META,
  SPREAD_LABEL,
  TRANSMISSION_META,
  type Pathogen,
} from "@/data/pathogens"
import { formatNumber } from "@/lib/format"
import { cn } from "@/lib/utils"

/** Erregertyp, Verbreitung, Risikogruppe und Meldepflicht als Badges. */
export function PathogenBadges({ pathogen: p }: { pathogen: Pathogen }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <Badge>{KIND_META[p.kind].label}</Badge>
      <Badge variant="secondary">{SPREAD_LABEL[p.spread]}</Badge>
      {p.riskGroup && (
        <Badge
          variant="outline"
          className={cn(p.riskGroup === 4 && "border-destructive/60 text-destructive")}
        >
          {RISK_GROUP_META[p.riskGroup].label}
        </Badge>
      )}
      {p.cancers && p.cancers.length > 0 && <Badge variant="outline">krebserzeugend</Badge>}
      {p.notifiable && (
        <Badge variant="outline" title="Meldepflicht nach Infektionsschutzgesetz">
          meldepflichtig
        </Badge>
      )}
    </div>
  )
}

/** Die Kennzahlen des Infektionsverhaltens: R₀, Letalität, Inkubationszeit. */
export function PathogenMetrics({ pathogen: p }: { pathogen: Pathogen }) {
  const items: { label: string; value: string; hint: string; wide?: boolean }[] = []
  if (p.r0) {
    items.push({
      label: "Basisreproduktionszahl R₀",
      value: `${formatNumber(p.r0.low)} – ${formatNumber(p.r0.high)}`,
      hint: "Wie viele Menschen ein Infizierter in einer Bevölkerung ohne Schutz ansteckt. Unter 1 erlischt eine Infektionskette von selbst.",
    })
  }
  if (p.cfr) {
    items.push({
      label: "Letalität",
      value:
        p.cfr.low === p.cfr.high
          ? `${formatNumber(p.cfr.low)} %`
          : `${formatNumber(p.cfr.low)} – ${formatNumber(p.cfr.high)} %`,
      hint: "Anteil der Erkrankten, die sterben. Die Spanne hängt von Verlaufsform und medizinischer Versorgung ab.",
    })
  }
  items.push({
    label: "Inkubationszeit",
    value: p.incubation,
    hint: "Zeit von der Ansteckung bis zu den ersten Beschwerden.",
    // Oft ein ganzer Satz; steht deshalb über die volle Breite statt in einer schmalen Spalte
    wide: true,
  })

  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {items.map((it) => (
        <div
          key={it.label}
          className={cn("rounded-md border p-3", it.wide && "sm:col-span-2")}
        >
          <Tooltip>
            <TooltipTrigger
              render={
                <dt className="cursor-help text-xs text-muted-foreground underline decoration-dotted underline-offset-2">
                  {it.label}
                </dt>
              }
            />
            <TooltipContent className="max-w-xs">{it.hint}</TooltipContent>
          </Tooltip>
          <dd className="mt-1 text-sm font-medium">{it.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Wie der Erreger übertragen wird: Wege mit Symbol, dazu der erklärende Text. */
export function TransmissionPanel({ pathogen: p }: { pathogen: Pathogen }) {
  return (
    <div className="space-y-4">
      <ul className="space-y-3">
        {p.transmission.map((t) => {
          const meta = TRANSMISSION_META[t]
          const Icon = TRANSMISSION_ICON[t]
          return (
            <li key={t} className="flex gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md border">
                <Icon className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium">{meta.label}</p>
                <p className="text-xs text-muted-foreground">{meta.description}</p>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="text-sm leading-relaxed">{p.transmissionNote}</p>
      {p.contagious && (
        <p className="text-sm">
          <span className="text-xs text-muted-foreground">Ansteckend: </span>
          {p.contagious}
        </p>
      )}
    </div>
  )
}

/**
 * Regionale Aufschlüsselung der Todesfälle. Zeigt den Anteil als Balken und, wo die Quelle
 * ihn liefert, die absolute Zahl; sonst den Anteil mal der weltweiten besten Schätzung.
 */
export function RegionBreakdown({ pathogen: p }: { pathogen: Pathogen }) {
  const total = p.deathsPerYear?.best ?? null
  const max = Math.max(...p.regions.map((r) => r.share ?? 0), 0.0001)

  return (
    <div className="space-y-3">
      <ul className="space-y-3">
        {p.regions.map((r) => {
          const absolute = r.deathsPerYear?.best ?? (total && r.share ? total * r.share : null)
          return (
            <li key={r.name} className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="text-sm font-medium">{r.name}</span>
                <span className="text-sm tabular-nums text-muted-foreground">
                  {r.share === null ? (
                    "ohne Angabe"
                  ) : (
                    <>
                      {Math.round(r.share * 100)} %
                      {absolute !== null && (
                        <span className="ml-2 text-foreground">
                          ≈ {formatNumber(absolute)}
                          <span className="text-muted-foreground"> Tote/Jahr</span>
                        </span>
                      )}
                    </>
                  )}
                </span>
              </div>
              {r.share !== null && (
                <div className="h-1.5 w-full rounded-sm bg-muted">
                  <div
                    className="h-full rounded-sm bg-foreground"
                    style={{ width: `${(r.share / max) * 100}%` }}
                  />
                </div>
              )}
              {r.note && <p className="text-xs text-muted-foreground">{r.note}</p>}
            </li>
          )
        })}
      </ul>
      <p className="text-xs text-muted-foreground">
        Anteile gerundet. Absolute Zahlen aus dem Anteil der weltweiten besten Schätzung
        hochgerechnet, wo die Quelle keine Regionalzahl nennt.
      </p>
    </div>
  )
}

/**
 * Risikogruppe nach Biostoffverordnung – das Gegenstück zur CLP-Einstufung bei Gefahrstoffen:
 * eine amtliche Einordnung, wie gefährlich der Umgang mit dem Erreger ist.
 */
export function RiskGroupPanel({ pathogen: p }: { pathogen: Pathogen }) {
  if (!p.riskGroup) return null
  const meta = RISK_GROUP_META[p.riskGroup]
  return (
    <Card className={cn(p.riskGroup === 4 && "border-destructive/50")}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <span
            className={cn(
              "flex size-8 items-center justify-center rounded-md border font-semibold",
              p.riskGroup === 4
                ? "border-destructive/60 bg-destructive/10 text-destructive"
                : "bg-muted"
            )}
            aria-hidden
          >
            {p.riskGroup}
          </span>
          {meta.label}
        </CardTitle>
        <CardDescription>Einstufung nach Biostoffverordnung (TRBA 460/462/464/466)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <p className="leading-relaxed">{meta.description}</p>
        {p.riskGroupNote && <p className="text-muted-foreground">{p.riskGroupNote}</p>}
        {p.notifiable && (
          <p className="text-muted-foreground">
            In Deutschland besteht Meldepflicht nach dem Infektionsschutzgesetz.
          </p>
        )}
        <p>
          <span className="text-xs text-muted-foreground">Grundlage: </span>
          <SourceRefs ids={["trba"]} />
        </p>
      </CardContent>
    </Card>
  )
}

/** Steckbrief: Erreger, Krankheit, Reservoir, Impfung, Behandlung, Vorbeugung. */
export function PathogenProfile({ pathogen: p }: { pathogen: Pathogen }) {
  return (
    <dl className="space-y-3 text-sm">
      <div>
        <dt className="text-xs text-muted-foreground">Erreger</dt>
        <dd className="italic">{p.agent}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Krankheit</dt>
        <dd>{p.disease}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Reservoir</dt>
        <dd>{p.reservoir}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Impfung</dt>
        <dd>{p.vaccine}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Behandlung</dt>
        <dd>{p.treatment}</dd>
      </div>
      <div>
        <dt className="text-xs text-muted-foreground">Was wirkt</dt>
        <dd>
          <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
            {p.prevention.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </dd>
      </div>
      {p.cancers && p.cancers.length > 0 && (
        <div>
          <dt className="text-xs text-muted-foreground">Verursachte Krebsarten</dt>
          <dd>
            <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
              {p.cancers.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </dd>
        </div>
      )}
    </dl>
  )
}

/** Verwandte Erreger und Quellen. */
export function PathogenLinks({ pathogen: p }: { pathogen: Pathogen }) {
  return (
    <div className="space-y-3 text-sm">
      {p.relatedIds && p.relatedIds.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">Verwandt:</span>
          {p.relatedIds.map((id) => (
            <Badge key={id} variant="secondary" render={<Link to={`/erreger/${id}`} />}>
              {PATHOGEN_BY_ID[id]?.name ?? id} →
            </Badge>
          ))}
        </div>
      )}
      <p>
        <span className="text-xs text-muted-foreground">Quellen: </span>
        <SourceRefs ids={p.sourceIds} />
      </p>
    </div>
  )
}
