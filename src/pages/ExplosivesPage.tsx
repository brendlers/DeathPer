import { XIcon } from "lucide-react"
import { useEffect } from "react"
import { Link, useLocation, useSearchParams } from "react-router"
import { ChipRow, FilterChip } from "@/components/globe/shared"
import { Pictogram, StatementList } from "@/components/HazardPanel"
import { SourceRefs } from "@/components/SourceRefs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  EXPLOSIVES,
  ROLE_META,
  STATUS_LABEL,
  USE_LABEL,
  type Explosive,
  type ExplosiveRole,
  type ExplosiveUse,
} from "@/data/explosives"
import { PRODUCT_BY_ID } from "@/data/products"

const USES = Object.keys(USE_LABEL) as ExplosiveUse[]
const ROLES = Object.keys(ROLE_META) as ExplosiveRole[]

function listParam<T extends string>(params: URLSearchParams, key: string, allowed: T[]): T[] {
  return (params.get(key)?.split(",") ?? []).filter((x): x is T => allowed.includes(x as T))
}

export function ExplosivesPage() {
  const [params, setParams] = useSearchParams()
  const { hash } = useLocation()
  const uses = listParam(params, "nutzung", USES)
  const roles = listParam(params, "typ", ROLES)

  const visible = EXPLOSIVES.filter(
    (e) =>
      (uses.length === 0 || e.uses.some((u) => uses.includes(u))) &&
      (roles.length === 0 || roles.includes(e.role))
  )

  // Sprung zu einem Stoff, wenn die Seite mit #id geöffnet wird
  useEffect(() => {
    if (!hash) return
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: "start" })
  }, [hash])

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
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Sprengstoffe</h1>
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
          Ein Stoff kann in mehreren Spalten stehen. Anklicken springt zur Beschreibung.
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
                              <a href={`#${e.id}`} className="underline-offset-2 hover:underline">
                                {e.name}
                              </a>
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

function ExplosiveCard({ explosive: e }: { explosive: Explosive }) {
  const products = e.productIds.map((id) => PRODUCT_BY_ID[id]).filter(Boolean)
  const hz = e.hazards

  return (
    <Card id={e.id} className="scroll-mt-28 target:ring-2 target:ring-foreground/40">
      <CardHeader className="space-y-2">
        <CardTitle className="text-lg">
          {e.name}
          {e.aliases && (
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              {e.aliases.join(" · ")}
            </span>
          )}
        </CardTitle>
        <div className="flex flex-wrap gap-1.5">
          <Badge>{ROLE_META[e.role].label}</Badge>
          {e.uses.map((u) => (
            <Badge key={u} variant="secondary">
              {USE_LABEL[u]}
            </Badge>
          ))}
          <Badge variant="outline">{e.chemClass}</Badge>
          <Badge variant="outline">{STATUS_LABEL[e.status]}</Badge>
          {e.unClass && <Badge variant="outline">UN-Klasse {e.unClass}</Badge>}
        </div>
        <CardDescription className="text-sm leading-relaxed text-foreground/80">
          {e.summary}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4 text-sm">
        <dl className="space-y-3">
          <div>
            <dt className="text-xs text-muted-foreground">Typische Nutzung</dt>
            <dd>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
                {e.applications.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Herstellung</dt>
            <dd>{e.producers}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Einsatz und Regionen</dt>
            <dd>{e.regions}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Seit</dt>
            <dd>{e.since}</dd>
          </div>
          {e.incidents && e.incidents.length > 0 && (
            <div>
              <dt className="text-xs text-muted-foreground">Unglücke und Anschläge</dt>
              <dd>
                <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
                  {e.incidents.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>

        <div className="space-y-3 border-t pt-4">
          {hz ? (
            <>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant={hz.signalWord === "Gefahr" ? "destructive" : "secondary"}>
                  {hz.signalWord}
                </Badge>
                <div className="flex gap-3 px-1">
                  {hz.pictograms.map((p) => (
                    <Pictogram key={p} code={p} compact />
                  ))}
                </div>
              </div>
              <StatementList title="Gefahrenhinweise (H-Sätze)" items={hz.h} />
              <details className="group">
                <summary className="cursor-pointer text-sm font-medium text-muted-foreground hover:text-foreground">
                  Sicherheitshinweise (P-Sätze, {hz.p.length})
                </summary>
                <div className="mt-2">
                  <StatementList items={hz.p} />
                </div>
              </details>
              <p className="text-xs text-muted-foreground">
                {hz.basis}. Quelle: <SourceRefs ids={hz.sourceIds} />
              </p>
            </>
          ) : (
            <p className="text-muted-foreground">{e.hazardNote}</p>
          )}
        </div>

        <div className="mt-auto space-y-3 border-t pt-4">
          {products.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground">Produkt:</span>
              {products.map((p) => (
                <Badge key={p.id} variant="secondary" render={<Link to={`/produkt/${p.id}`} />}>
                  {p.name} →
                </Badge>
              ))}
            </div>
          )}
          <p>
            <span className="text-xs text-muted-foreground">Quellen: </span>
            <SourceRefs ids={e.sourceIds} />
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
