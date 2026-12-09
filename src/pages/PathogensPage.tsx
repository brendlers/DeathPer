import { XIcon } from "lucide-react"
import { Link, useSearchParams } from "react-router"
import { ChipRow, FilterChip } from "@/components/globe/shared"
import { TRANSMISSION_ICON } from "@/components/pathogen-icons"
import { PathogenBadges } from "@/components/PathogenFacts"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  KIND_META,
  PATHOGENS,
  PATHOGENS_BY_DEATHS,
  TRANSMISSION_META,
  type Pathogen,
  type PathogenKind,
  type TransmissionId,
} from "@/data/pathogens"
import { formatNumber } from "@/lib/format"

const KINDS = Object.keys(KIND_META) as PathogenKind[]
const WAYS = Object.keys(TRANSMISSION_META) as TransmissionId[]

function listParam<T extends string>(params: URLSearchParams, key: string, allowed: T[]): T[] {
  return (params.get(key)?.split(",") ?? []).filter((x): x is T => allowed.includes(x as T))
}

export function PathogensPage() {
  const [params, setParams] = useSearchParams()
  const kinds = listParam(params, "typ", KINDS)
  const ways = listParam(params, "weg", WAYS)

  const visible = PATHOGENS.filter(
    (p) =>
      (kinds.length === 0 || kinds.includes(p.kind)) &&
      (ways.length === 0 || p.transmission.some((t) => ways.includes(t)))
  )

  function toggle(key: "typ" | "weg", list: string[], id: string) {
    const nextList = list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
    const next = new URLSearchParams(params)
    if (nextList.length > 0) next.set(key, nextList.join(","))
    else next.delete(key)
    setParams(next, { replace: true })
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Krankheitserreger im Überblick
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          {PATHOGENS.length} Viren, Bakterien, Pilze, Parasiten und Prionen: wie viele Menschen sie
          pro Jahr töten, in welchen Regionen, wie sie übertragen werden, wie ansteckend und wie
          tödlich sie sind – und was gegen sie wirkt.
        </p>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Bewusst nicht enthalten: Angaben zur minimalen Infektionsdosis. Das ist bei Erregern das
          Gegenstück zur tödlichen Dosis bei Giftstoffen, die dieses Projekt ebenfalls weglässt.
        </p>
      </header>

      <Ranking />
      <CancerNote />

      <section className="space-y-4">
        <div className="space-y-2">
          <ChipRow label="Erregertyp">
            {KINDS.map((k) => (
              <FilterChip
                key={k}
                active={kinds.includes(k)}
                onClick={() => toggle("typ", kinds, k)}
                count={PATHOGENS.filter((p) => p.kind === k).length}
              >
                {KIND_META[k].plural}
              </FilterChip>
            ))}
          </ChipRow>
          <ChipRow label="Übertragung">
            {WAYS.map((w) => {
              const Icon = TRANSMISSION_ICON[w]
              return (
                <FilterChip
                  key={w}
                  active={ways.includes(w)}
                  onClick={() => toggle("weg", ways, w)}
                  icon={<Icon className="size-3.5" />}
                  count={PATHOGENS.filter((p) => p.transmission.includes(w)).length}
                >
                  {TRANSMISSION_META[w].label}
                </FilterChip>
              )
            })}
            {(kinds.length > 0 || ways.length > 0) && (
              <Button variant="ghost" size="sm" onClick={() => setParams({}, { replace: true })}>
                <XIcon /> Filter zurücksetzen
              </Button>
            )}
          </ChipRow>
        </div>

        <p className="text-sm text-muted-foreground">
          {visible.length === PATHOGENS.length
            ? `Alle ${visible.length} Erreger`
            : `${visible.length} von ${PATHOGENS.length} Erregern`}
        </p>

        <div className="grid gap-4 lg:grid-cols-2">
          {visible.map((p) => (
            <PathogenCard key={p.id} pathogen={p} />
          ))}
        </div>
      </section>

      <p className="text-xs text-muted-foreground">
        Startdaten eines Kunstprojekts. Die Zahlen stammen aus WHO-Faktenblättern, UNAIDS, den
        Global-Burden-of-Disease-Schätzungen und einzelnen Fachstudien und sind Größenordnungen,
        keine geprüften Einzelwerte. Keine medizinische Beratung.
      </p>
    </div>
  )
}

/** Rangliste nach Toten pro Jahr – der direkte Vergleich, worum es dem Projekt geht. */
function Ranking() {
  const max = PATHOGENS_BY_DEATHS[0]?.deathsPerYear?.best ?? 1
  const without = PATHOGENS.filter((p) => !p.deathsPerYear || p.deathsPerYear.best === 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tote pro Jahr</CardTitle>
        <CardDescription>
          Beste Schätzung, weltweit. Die Zahlen dürfen nicht addiert werden: Tuberkulose- und
          Pilztote werden teils auch bei HIV gezählt, und Krebstote stehen beim verursachenden
          Erreger.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-2">
          {PATHOGENS_BY_DEATHS.map((p) => {
            const best = p.deathsPerYear?.best ?? 0
            return (
              <li
                key={p.id}
                className="grid grid-cols-[minmax(5rem,8rem)_1fr_auto] items-center gap-2 sm:grid-cols-[minmax(9rem,13rem)_1fr_auto] sm:gap-3"
              >
                <Link
                  to={`/erreger/${p.id}`}
                  className="truncate text-sm underline-offset-2 hover:underline"
                  title={p.name}
                >
                  {p.name}
                </Link>
                <div className="h-2 w-full rounded-sm bg-muted">
                  <div
                    className="h-full rounded-sm bg-foreground"
                    style={{ width: `${Math.max((best / max) * 100, 0.6)}%` }}
                  />
                </div>
                <span className="text-sm tabular-nums text-muted-foreground">
                  {formatNumber(best)}
                </span>
              </li>
            )
          })}
        </ul>
        {without.length > 0 && (
          <p className="text-sm text-muted-foreground">
            Ohne Jahreswert, weil sie nur in Ausbrüchen auftreten oder ausgerottet sind:{" "}
            {without.map((p, i) => (
              <span key={p.id}>
                {i > 0 && ", "}
                <Link to={`/erreger/${p.id}`} className="underline-offset-2 hover:underline">
                  {p.name}
                </Link>
              </span>
            ))}
            .
          </p>
        )}
      </CardContent>
    </Card>
  )
}

/** Krebs ist keine Infektionskrankheit – ein Teil davon aber schon. */
function CancerNote() {
  const oncogenic = PATHOGENS.filter((p) => p.cancers && p.cancers.length > 0)
  return (
    <Card>
      <CardHeader>
        <CardTitle>Krebs durch Erreger</CardTitle>
        <CardDescription>
          Krebs ist keine Infektionskrankheit – rund 13 Prozent aller Krebsfälle weltweit gehen
          aber auf einen Erreger zurück, und der ist vermeidbar.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <p className="leading-relaxed">
          Vier Erreger verursachen fast alle dieser Fälle: Helicobacter pylori (Magenkrebs), die
          Hepatitisviren B und C (Leberkrebs) und humane Papillomviren (Gebärmutterhalskrebs). Gegen
          drei von ihnen gibt es eine Impfung, gegen einen eine Antibiotikatherapie. Deshalb sind
          diese Krebsarten die einzigen, die sich durch Impfen und Behandeln der Infektion
          verhindern lassen.
        </p>
        <div className="flex flex-wrap gap-2">
          {oncogenic.map((p) => (
            <Badge key={p.id} variant="secondary" render={<Link to={`/erreger/${p.id}`} />}>
              {p.name} →
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

/** Kompakte Karte: Typ, Toten pro Jahr, Übertragung und Kurzbeschreibung. */
function PathogenCard({ pathogen: p }: { pathogen: Pathogen }) {
  return (
    <Card className="transition-colors hover:bg-muted/40">
      <CardHeader className="space-y-2">
        <CardTitle className="text-lg">
          <Link to={`/erreger/${p.id}`} className="hover:underline">
            {p.name}
          </Link>
          {p.aliases && (
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              {p.aliases.join(" · ")}
            </span>
          )}
        </CardTitle>
        <PathogenBadges pathogen={p} />
        <CardDescription className="text-sm leading-relaxed text-foreground/80">
          {p.summary}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-xs text-muted-foreground">Tote/Jahr</dt>
            <dd className="font-medium tabular-nums">
              {p.deathsPerYear ? formatNumber(p.deathsPerYear.best) : "–"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">R₀</dt>
            <dd className="font-medium tabular-nums">
              {p.r0 ? `${formatNumber(p.r0.low)}–${formatNumber(p.r0.high)}` : "–"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Letalität</dt>
            <dd className="font-medium tabular-nums">
              {p.cfr ? `${formatNumber(p.cfr.low)}–${formatNumber(p.cfr.high)} %` : "–"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Impfung</dt>
            <dd className="font-medium">{/^(Kein|Keine)/.test(p.vaccine) ? "keine" : "ja"}</dd>
          </div>
        </dl>
        <div className="flex flex-wrap gap-1.5">
          {p.transmission.map((t) => {
            const Icon = TRANSMISSION_ICON[t]
            return (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs text-muted-foreground"
                title={TRANSMISSION_META[t].description}
              >
                <Icon className="size-3" />
                {TRANSMISSION_META[t].label}
              </span>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
