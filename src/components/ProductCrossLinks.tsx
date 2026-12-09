import { MapPinIcon } from "lucide-react"
import { Link } from "react-router"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { EXPLOSIVES, ROLE_META } from "@/data/explosives"
import { COMMODITIES, MINING_SITES, SITE_KINDS } from "@/data/mines"
import type { Product } from "@/data/types"

/**
 * Verweise einer Produktseite auf die Einzelstoffe (Sprengstoffe) und auf die Abbau- und
 * Industriestandorte im Globus. Eigene Datei, damit die großen Datensätze erst bei Bedarf laden.
 */
export default function ProductCrossLinks({ product }: { product: Product }) {
  return (
    <>
      <ExplosiveMembers product={product} />
      <MiningSites product={product} />
    </>
  )
}

function ExplosiveMembers({ product }: { product: Product }) {
  const members = EXPLOSIVES.filter((e) => e.productIds.includes(product.id))
  if (members.length === 0) return null
  return (
    <Card>
      <CardHeader>
        <CardTitle>Stoffe in dieser Gruppe</CardTitle>
        <CardDescription>
          Jeder Stoff mit Nutzung, Herkunft, Einsatzregionen und Einstufung.{" "}
          <Link to="/sprengstoffe" className="underline underline-offset-2">
            Alle Sprengstoffe im Überblick
          </Link>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((e) => (
            <li key={e.id}>
              <Link to={`/sprengstoff/${e.id}`} className="text-sm font-medium hover:underline">
                {e.name}
              </Link>
              <span className="block text-xs text-muted-foreground">
                {ROLE_META[e.role].label} · {e.chemClass}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function MiningSites({ product }: { product: Product }) {
  const commodity = COMMODITIES.find((c) => c.productId === product.id)
  if (!commodity) return null
  const sites = MINING_SITES.filter((m) => m.commodities.includes(commodity.id))
  if (sites.length === 0) return null
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPinIcon className="size-4" /> Abbaugebiete und Industrie auf dem Globus
        </CardTitle>
        <CardDescription>
          {sites.length} Standorte, an denen {commodity.label} gefördert, verarbeitet oder gehandelt
          wird.{" "}
          <Link
            to={`/globus?ebene=rohstoffe&rohstoff=${commodity.id}`}
            className="underline underline-offset-2"
          >
            Alle auf dem Globus zeigen
          </Link>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {SITE_KINDS.map((k) => {
          const members = sites
            .filter((m) => m.kind === k.id)
            .sort((a, b) => a.name.localeCompare(b.name, "de"))
          if (members.length === 0) return null
          return (
            <section key={k.id}>
              <h3 className="mb-2 flex items-center gap-2 text-sm font-medium">
                {/* Farbe wie auf dem Globus; ohne Globus-Import, damit die Weltkarte nicht mitlädt */}
                <span
                  className="inline-block size-2.5 shrink-0 rounded-full"
                  style={{ background: `var(--region-${k.slot})` }}
                />
                {k.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {members.map((m) => (
                  <Badge
                    key={m.id}
                    variant="outline"
                    render={
                      <Link
                        to={`/globus?ebene=rohstoffe&rohstoff=${commodity.id}&punkt=${m.id}`}
                      />
                    }
                  >
                    {m.name}
                    <span className="text-muted-foreground">· {m.country}</span>
                  </Badge>
                ))}
              </div>
            </section>
          )
        })}
      </CardContent>
    </Card>
  )
}
