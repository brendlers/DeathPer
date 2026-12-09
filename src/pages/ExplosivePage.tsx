import { ArrowLeftIcon } from "lucide-react"
import { Link, useParams } from "react-router"
import { ExplosiveBadges, ExplosiveFacts, ExplosiveLinks } from "@/components/ExplosiveFacts"
import { HazardPanel } from "@/components/HazardPanel"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { EXPLOSIVES, EXPLOSIVE_BY_ID, ROLE_META, type Explosive } from "@/data/explosives"
import { NotFoundPage } from "./NotFoundPage"

/** Steckbrief eines einzelnen Sprengstoffs: `/sprengstoff/:id`. */
export function ExplosivePage() {
  const { id } = useParams()
  const e = id ? EXPLOSIVE_BY_ID[id] : undefined
  if (!e) return <NotFoundPage />

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2"
          nativeButton={false}
          render={<Link to="/sprengstoffe" />}
        >
          <ArrowLeftIcon /> Alle Sprengstoffe
        </Button>
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{e.name}</h1>
          {e.aliases && <p className="text-muted-foreground">{e.aliases.join(" · ")}</p>}
        </div>
        <ExplosiveBadges explosive={e} />
        <p className="max-w-3xl leading-relaxed">{e.summary}</p>
      </header>

      {/* Am Handy stehen die verwandten Stoffe am Ende, am Desktop rechts neben Steckbrief und Gefahren */}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <Card className="lg:col-start-1">
          <CardHeader>
            <CardTitle>Steckbrief</CardTitle>
            <CardDescription>{ROLE_META[e.role].description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <ExplosiveFacts explosive={e} />
            <div className="border-t pt-4">
              <ExplosiveLinks explosive={e} />
            </div>
          </CardContent>
        </Card>

        <div className="min-w-0 lg:col-start-1">
          {e.hazards ? (
            <HazardPanel hazards={e.hazards} />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Gefahren- und Sicherheitshinweise</CardTitle>
                <CardDescription>{e.hazardNote}</CardDescription>
              </CardHeader>
            </Card>
          )}
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <Related explosive={e} />
        </div>
      </div>
    </div>
  )
}

/** Andere Stoffe desselben Typs. */
function Related({ explosive: e }: { explosive: Explosive }) {
  const same = EXPLOSIVES.filter((x) => x.role === e.role && x.id !== e.id)
  if (same.length === 0) return null
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weitere: {ROLE_META[e.role].label}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="-mx-2 space-y-0.5">
          {same.map((x) => (
            <li key={x.id}>
              <Link
                to={`/sprengstoff/${x.id}`}
                className="flex flex-col rounded-md px-2 py-1.5 transition-colors hover:bg-muted"
              >
                <span className="text-sm font-medium">{x.name}</span>
                <span className="text-xs text-muted-foreground">{x.chemClass}</span>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
