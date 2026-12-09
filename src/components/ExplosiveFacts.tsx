import { Link } from "react-router"
import { SourceRefs } from "@/components/SourceRefs"
import { Badge } from "@/components/ui/badge"
import { ROLE_META, STATUS_LABEL, USE_LABEL, type Explosive } from "@/data/explosives"
import { PRODUCT_BY_ID } from "@/data/products"

/** Typ, Nutzungen, Stoffklasse, Status und UN-Klasse als Badges. */
export function ExplosiveBadges({ explosive: e }: { explosive: Explosive }) {
  return (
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
  )
}

/** Steckbrief: Nutzung, Herstellung, Regionen, seit wann, Unglücke und Anschläge. */
export function ExplosiveFacts({ explosive: e }: { explosive: Explosive }) {
  return (
    <dl className="space-y-3 text-sm">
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
  )
}

/** Verknüpfte Produkte und Quellen. */
export function ExplosiveLinks({ explosive: e }: { explosive: Explosive }) {
  const products = e.productIds.map((id) => PRODUCT_BY_ID[id]).filter(Boolean)
  return (
    <div className="space-y-3 text-sm">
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
  )
}
