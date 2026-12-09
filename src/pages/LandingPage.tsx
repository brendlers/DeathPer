import { ArrowRightIcon, GlobeIcon, SkullIcon } from "lucide-react"
import { lazy, Suspense } from "react"
import { Link } from "react-router"
import { AsciiSkull } from "@/components/AsciiSkull"
import { Button } from "@/components/ui/button"
import { HOTSPOTS } from "@/data/hotspots"
import { PRODUCTS } from "@/data/products"
import { REGION_PROFILES } from "@/data/regions"
import { SOURCES } from "@/data/sources"

// Weltkarte nur laden, wenn die Startseite sie braucht (eigener Chunk wie die Globus-Seite)
const LandingGlobe = lazy(() => import("@/components/LandingGlobe"))

const NAV = [
  { to: "/entdecken", label: "Entdecken" },
  { to: "/vergleich", label: "Vergleich" },
  { to: "/globus", label: "Globus" },
  { to: "/methodik", label: "Methodik" },
  { to: "/quellen", label: "Quellen" },
]

const STATS = [
  { value: PRODUCTS.length, label: "Produkte" },
  { value: HOTSPOTS.length, label: "Gefährliche Orte" },
  { value: REGION_PROFILES.length, label: "Länderprofile" },
  { value: SOURCES.length, label: "Quellen" },
]

export function LandingPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-14 items-center gap-2 px-4 sm:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <SkullIcon className="size-5 text-destructive" />
          <span className="font-semibold tracking-tight">DeathPer</span>
        </Link>
        <nav className="ml-auto flex min-w-0 items-center gap-1 overflow-x-auto">
          {NAV.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-2.5 py-1.5 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:px-3"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </header>

      {/* Bühne: Totenkopf und Titel */}
      <section className="relative grid flex-1 grid-cols-1 items-center gap-6 px-4 pb-12 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10">
        <div className="order-2 max-w-xl min-w-0 space-y-6 lg:order-1 lg:justify-self-end">
          <p className="font-mono text-xs tracking-[0.3em] text-destructive uppercase">
            Ein Kunstprojekt
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Was kostet ein Produkt an Menschenleben?
          </h1>
          <p className="text-lg text-muted-foreground text-pretty">
            DeathPer rechnet Todesfälle in Lieferketten und bei der Nutzung auf einzelne Produkte
            um: Tote pro Karat, pro Gramm, pro Kilowattstunde. Und es zeigt, wo auf der Erde
            gestorben wird.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button size="lg" nativeButton={false} render={<Link to="/entdecken" />}>
              Produkte entdecken
              <ArrowRightIcon />
            </Button>
            <Button size="lg" variant="outline" nativeButton={false} render={<Link to="/globus" />}>
              <GlobeIcon />
              Zum Globus
            </Button>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-t pt-5 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="text-xs text-muted-foreground">{s.label}</dt>
                <dd className="text-2xl font-semibold tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <AsciiSkull className="order-1 h-[52svh] w-full min-w-0 lg:order-2 lg:h-[78svh]" />
      </section>

      {/* Globus */}
      <section className="border-t bg-muted/20 px-4 py-16 sm:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="min-w-0 space-y-4">
            <p className="font-mono text-xs tracking-[0.3em] text-destructive uppercase">
              Die Karte
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-balance">
              Wo auf der Erde gestorben wird
            </h2>
            <p className="text-muted-foreground text-pretty">
              {HOTSPOTS.length} gefährliche Orte, dazu Katastrophen von Delft 1654 bis Bandar Abbas
              2025, Seuchenherde und Ausbrüche, Minen und Wildtiere – alles auf einem Globus. Dazu
              Länderebenen für Drogen, Pestizide und Sprengstoffe. Globus ziehen zum Drehen, Punkt
              anklicken für Details.
            </p>
            <Button variant="outline" nativeButton={false} render={<Link to="/globus" />}>
              Globus öffnen
              <ArrowRightIcon />
            </Button>
          </div>
          <Suspense
            fallback={
              <div className="mx-auto flex aspect-square w-full max-w-180 items-center justify-center text-muted-foreground">
                Globus wird geladen …
              </div>
            }
          >
            <LandingGlobe />
          </Suspense>
        </div>
      </section>

      <footer className="border-t px-4 py-4 text-xs text-muted-foreground sm:px-8">
        Alle Zahlen sind Schätzungen mit großer Unsicherheit. Wenn dich Gedanken an den Tod
        belasten: Die TelefonSeelsorge ist rund um die Uhr erreichbar unter 0800 111 0 111.
        Falls du Gefahrstoffe findest, melde sie bitte an die zuständige Behörde. Generell
        kann der Notruf 112 helfen und vermittelt an Polizei, Feuerwehr und Rettungsdienste. <br />
        <br />
      </footer>
    </div>
  )
}
