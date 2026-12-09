import { XIcon } from "lucide-react"
import { Link, useSearchParams } from "react-router"
import { ExplosiveBadges } from "@/components/ExplosiveFacts"
import { ChipRow, FilterChip } from "@/components/globe/shared"
import { Pictogram } from "@/components/HazardPanel"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  EXPLOSIVES,
  ROLE_META,
  USE_LABEL,
  type Explosive,
  type ExplosiveRole,
  type ExplosiveUse,
} from "@/data/explosives"

const USES = Object.keys(USE_LABEL) as ExplosiveUse[]
const ROLES = Object.keys(ROLE_META) as ExplosiveRole[]

function listParam<T extends string>(params: URLSearchParams, key: string, allowed: T[]): T[] {
  return (params.get(key)?.split(",") ?? []).filter((x): x is T => allowed.includes(x as T))
}

export function ExplosivesPage() {
  const [params, setParams] = useSearchParams()
  const uses = listParam(params, "nutzung", USES)
  const roles = listParam(params, "typ", ROLES)

  const visible = EXPLOSIVES.filter(
    (e) =>
      (uses.length === 0 || e.uses.some((u) => uses.includes(u))) &&
      (roles.length === 0 || roles.includes(e.role))
  )

  function toggle(key: "nutzung" | "typ", list: string[], id: string) {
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
          Sprengstoffe im Überblick
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          {EXPLOSIVES.length} Explosivstoffe einzeln: wofür sie gebraucht werden, wer sie herstellt,
          wo sie eingesetzt werden, welche Unglücke und Anschläge mit ihnen verbunden sind und wie
          sie nach CLP eingestuft sind. Die Übersicht ordnet sie nach Typ und Nutzung.
        </p>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Bewusst nicht enthalten: Zusammensetzungen, Herstellung, Beschaffung und Zündung.
        </p>
      </header>

      <Overview />

      <section className="space-y-4">
        <div className="space-y-2">
          <ChipRow label="Nutzung">
            {USES.map((u) => (
              <FilterChip
                key={u}
                active={uses.includes(u)}
                onClick={() => toggle("nutzung", uses, u)}
                count={EXPLOSIVES.filter((e) => e.uses.includes(u)).length}
              >
                {USE_LABEL[u]}
              </FilterChip>
            ))}
          </ChipRow>
          <ChipRow label="Typ">
            {ROLES.map((r) => (
              <FilterChip
                key={r}
                active={roles.includes(r)}
                onClick={() => toggle("typ", roles, r)}
                count={EXPLOSIVES.filter((e) => e.role === r).length}
              >
                {ROLE_META[r].label}
              </FilterChip>
            ))}
            {(uses.length > 0 || roles.length > 0) && (
              <Button variant="ghost" size="sm" onClick={() => setParams({}, { replace: true })}>
                <XIcon /> Filter zurücksetzen
              </Button>
            )}
          </ChipRow>
        </div>

        <p className="text-sm text-muted-foreground">
          {visible.length === EXPLOSIVES.length
            ? `Alle ${visible.length} Stoffe`
            : `${visible.length} von ${EXPLOSIVES.length} Stoffen`}
        </p>

        <div className="grid gap-4 lg:grid-cols-2">
          {visible.map((e) => (
            <ExplosiveCard key={e.id} explosive={e} />
          ))}
        </div>
      </section>

      <p className="text-xs text-muted-foreground">
        Einstufung von Reinstoffen nach CLP-Verordnung Anhang VI oder, wo es keine harmonisierte
        Einstufung gibt, nach der Mehrheit der Meldungen an die ECHA. Gemische nach ihrer
        Gefahrgut-Unterklasse. Symbole vereinfacht; maßgeblich ist das Sicherheitsdatenblatt.
      </p>
    </div>
  )
}

/** Matrix Typ × Nutzung: welcher Stoff wo steht. */
function Overview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Übersicht nach Typ und Nutzung</CardTitle>
        <CardDescription>
          Ein Stoff kann in mehreren Spalten stehen. Anklicken öffnet den Steckbrief.
        </CardDescription>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-[44rem] border-collapse text-sm">
          <thead>
            <tr>
              <th className="w-44 border-b p-2 text-left font-medium text-muted-foreground">
                Typ
              </th>
              {USES.map((u) => (
                <th key={u} className="border-b p-2 text-left font-medium">
                  {USE_LABEL[u]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROLES.map((r) => (
              <tr key={r} className="align-top">
                <th scope="row" className="border-b p-2 text-left font-normal">
                  <span className="block font-medium">{ROLE_META[r].label}</span>
                  <span className="block text-xs text-muted-foreground">
                    {ROLE_META[r].description}
                  </span>
                </th>
                {USES.map((u) => {
                  const members = EXPLOSIVES.filter((e) => e.role === r && e.uses.includes(u))
                  return (
                    <td key={u} className="border-b p-2">
                      {members.length === 0 ? (
                        <span className="text-muted-foreground">–</span>
                      ) : (
                        <ul className="space-y-0.5">
                          {members.map((e) => (
                            <li key={e.id}>
                              <Link
                                to={`/sprengstoff/${e.id}`}
                                className="underline-offset-2 hover:underline"
                              >
                                {e.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  )
}

/** Kompakte Karte: das Wichtigste auf einen Blick, Details auf der Stoffseite. */
function ExplosiveCard({ explosive: e }: { explosive: Explosive }) {
  const hz = e.hazards
  return (
    <Card className="transition-colors hover:bg-muted/40">
      <CardHeader className="space-y-2">
        <CardTitle className="text-lg">
          <Link to={`/sprengstoff/${e.id}`} className="hover:underline">
            {e.name}
          </Link>
          {e.aliases && (
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              {e.aliases.join(" · ")}
            </span>
          )}
        </CardTitle>
        <ExplosiveBadges explosive={e} />
        <CardDescription className="text-sm leading-relaxed text-foreground/80">
          {e.summary}
        </CardDescription>
      </CardHeader>
      <CardContent className="mt-auto flex flex-wrap items-center justify-between gap-3">
        {hz ? (
          <div className="flex items-center gap-3">
            <Badge variant={hz.signalWord === "Gefahr" ? "destructive" : "secondary"}>
              {hz.signalWord}
            </Badge>
            <div className="flex gap-3 px-1">
              {hz.pictograms.map((p) => (
                <Pictogram key={p} code={p} compact />
              ))}
            </div>
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">Keine CLP-Einstufung</span>
        )}
        <Link to={`/sprengstoff/${e.id}`} className="text-sm font-medium hover:underline">
          Steckbrief →
        </Link>
      </CardContent>
    </Card>
  )
}
