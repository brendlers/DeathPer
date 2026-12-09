import { ArrowLeftIcon } from "lucide-react"
import { Link, useParams } from "react-router"
import { ConfidenceBadge } from "@/components/ConfidenceBadge"
import {
  PathogenBadges,
  PathogenLinks,
  PathogenMetrics,
  PathogenProfile,
  RegionBreakdown,
  RiskGroupPanel,
  TransmissionPanel,
} from "@/components/PathogenFacts"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ANIMAL_BY_ID } from "@/data/animals"
import { KIND_META, PATHOGEN_BY_ID, type Pathogen } from "@/data/pathogens"
import { formatNumber, formatRange } from "@/lib/format"
import { NotFoundPage } from "./NotFoundPage"

/** Steckbrief eines einzelnen Erregers: `/erreger/:id`. */
export function PathogenPage() {
  const { id } = useParams()
  const p = id ? PATHOGEN_BY_ID[id] : undefined
  if (!p) return <NotFoundPage />

  // Ohne Ausbrüche und Überträger bleibt die rechte Spalte leer; dann die Regionen über die volle Breite
  const animals = (p.animalIds ?? []).map((a) => ANIMAL_BY_ID[a]).filter(Boolean)
  const hasSide = (p.outbreaks?.length ?? 0) > 0 || animals.length > 0

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2"
          nativeButton={false}
          render={<Link to="/erreger" />}
        >
          <ArrowLeftIcon /> Alle Erreger
        </Button>
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{p.name}</h1>
          {p.aliases && <p className="text-muted-foreground">{p.aliases.join(" · ")}</p>}
        </div>
        <PathogenBadges pathogen={p} />
        <p className="max-w-3xl leading-relaxed">{p.summary}</p>
      </header>

      <DeathsCard pathogen={p} />

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Infektionsverhalten</CardTitle>
            <CardDescription>Wie der Erreger von einem Menschen zum nächsten kommt</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <PathogenMetrics pathogen={p} />
            {(p.r0Note || p.cfrNote) && (
              <div className="space-y-2 text-sm text-muted-foreground">
                {p.r0Note && <p>{p.r0Note}</p>}
                {p.cfrNote && <p>{p.cfrNote}</p>}
              </div>
            )}
            <div className="border-t pt-4">
              <TransmissionPanel pathogen={p} />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Steckbrief</CardTitle>
              <CardDescription>{KIND_META[p.kind].description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <PathogenProfile pathogen={p} />
              <div className="border-t pt-4">
                <PathogenLinks pathogen={p} />
              </div>
            </CardContent>
          </Card>

          <RiskGroupPanel pathogen={p} />
        </div>
      </div>

      <div className={hasSide ? "grid items-start gap-6 lg:grid-cols-2" : "space-y-6"}>
        <Card>
          <CardHeader>
            <CardTitle>Regionale Verteilung</CardTitle>
            <CardDescription>
              Wo die Todesfälle anfallen – nach WHO-Regionen oder benannten Schwerpunkten
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RegionBreakdown pathogen={p} />
          </CardContent>
        </Card>

        {hasSide && (
          <div className="space-y-6">
            {p.outbreaks && p.outbreaks.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Ausbrüche und Epidemien</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc space-y-2 pl-5 text-sm">
                    {p.outbreaks.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
            <VectorCard pathogen={p} />
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        Startdaten eines Kunstprojekts: Größenordnungen aus WHO-Faktenblättern, UNAIDS und
        Modellrechnungen, nicht Zeile für Zeile gegen die Quellen geprüft. Keine medizinische
        Beratung. Bewusst nicht enthalten sind Angaben zur minimalen Infektionsdosis.
      </p>
    </div>
  )
}

/** Tote pro Jahr mit Spanne, Bezugsjahr und Einordnung. */
function DeathsCard({ pathogen: p }: { pathogen: Pathogen }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <CardTitle>Tote pro Jahr</CardTitle>
            <CardDescription>Bezug: {p.deathsYear}</CardDescription>
          </div>
          <ConfidenceBadge value={p.confidence} />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {p.deathsPerYear ? (
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="text-3xl font-semibold tabular-nums">
              {formatNumber(p.deathsPerYear.best)}
            </span>
            <span className="text-sm text-muted-foreground tabular-nums">
              Spanne {formatRange(p.deathsPerYear)}
            </span>
          </div>
        ) : (
          <p className="text-sm">
            Kein sinnvoller Jahreswert – der Erreger tritt nur in einzelnen Ausbrüchen auf.
          </p>
        )}
        {p.deathsNote && <p className="text-sm text-muted-foreground">{p.deathsNote}</p>}
      </CardContent>
    </Card>
  )
}

/** Überträger, die auch in der Globus-Ebene „Wildtiere“ stehen. */
function VectorCard({ pathogen: p }: { pathogen: Pathogen }) {
  const animals = (p.animalIds ?? []).map((id) => ANIMAL_BY_ID[id]).filter(Boolean)
  if (animals.length === 0) return null
  return (
    <Card>
      <CardHeader>
        <CardTitle>Überträger auf dem Globus</CardTitle>
        <CardDescription>
          Wo diese Tiere gefährlich werden, zeigt die Ebene „Wildtiere“
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-sm">
          {animals.map((a) => (
            <li key={a.id} className="flex flex-wrap items-baseline justify-between gap-x-3">
              <Link
                to={`/globus?ebene=wildtiere&tier=${a.id}`}
                className="font-medium underline-offset-2 hover:underline"
              >
                {a.name} →
              </Link>
              <span className="text-xs text-muted-foreground">{a.species}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
