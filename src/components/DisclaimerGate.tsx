import { AlertTriangleIcon, SkullIcon } from "lucide-react"
import { useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"

// Version im Schlüssel erhöhen, wenn sich der Text wesentlich ändert: Dann sehen alle den Hinweis erneut.
const STORAGE_KEY = "deathper:hinweis-bestaetigt:v1"

function readAccepted(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "ja"
  } catch {
    return false
  }
}

/**
 * Vorschaltseite: Hinweis auf morbide Inhalte, ungeprüfte Daten und Haftungsausschluss.
 * Erst nach Bestätigung wird die eigentliche App gerendert (auch bei direkten Links auf Unterseiten).
 */
export function DisclaimerGate({ children }: { children: ReactNode }) {
  const [accepted, setAccepted] = useState(readAccepted)
  const [left, setLeft] = useState(false)

  if (accepted) return <>{children}</>

  function accept() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "ja")
    } catch {
      // Ohne Speicher (privater Modus) gilt die Bestätigung nur für diesen Besuch
    }
    setAccepted(true)
  }

  if (left) {
    return (
      <main className="flex min-h-svh items-center justify-center px-4">
        <div className="max-w-md space-y-3 text-center">
          <p className="text-lg font-medium">Gute Entscheidung.</p>
          <p className="text-muted-foreground">Du kannst dieses Fenster jetzt schließen.</p>
          <Button variant="ghost" size="sm" onClick={() => setLeft(false)}>
            Zurück zum Hinweis
          </Button>
        </div>
      </main>
    )
  }

  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-10">
      <section
        aria-labelledby="hinweis-titel"
        className="w-full max-w-xl space-y-6 rounded-xl border border-destructive/40 bg-card p-6 shadow-lg sm:p-8"
      >
        <div className="flex items-center gap-3">
          <SkullIcon className="size-7 shrink-0 text-destructive" />
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-destructive uppercase">
              DeathPer · Bevor du eintrittst
            </p>
            <h1 id="hinweis-titel" className="text-2xl font-semibold tracking-tight">
              Hinweis und Haftungsausschluss
            </h1>
          </div>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-pretty sm:text-base">
          <p>
            <strong>Morbide Inhalte.</strong> Diese Seite ist ein Kunstprojekt über Tod. Sie rechnet
            Todesfälle auf Produkte um und beschreibt Unglücke, Gewalt, Gifte, Drogen, Sprengstoffe
            und tödliche Orte. Das ist verstörend und mit Vorsicht zu genießen.
          </p>
          <p>
            <strong>Nicht für empfindliche Menschen und nicht für Minderjährige.</strong> Wenn du
            unter 18 Jahre alt bist oder dich solche Themen belasten, verlasse die Seite bitte.
          </p>
          <p>
            <strong>Ohne Gewähr.</strong> Alle Zahlen sind Schätzungen aus verschiedenen Quellen
            und können fehlerhaft, veraltet oder unvollständig sein. Prüfe jede Information selbst,
            bevor du sie verwendest oder weitergibst. Für die Richtigkeit, Vollständigkeit und
            Aktualität der Inhalte und für Folgen ihrer Nutzung übernehme ich keine Verantwortung
            und keine Haftung. Die Seite ist keine medizinische, rechtliche oder sicherheitstechnische
            Beratung.
          </p>
          <div className="flex gap-3 rounded-lg bg-muted/60 p-3 text-muted-foreground">
            <AlertTriangleIcon className="mt-0.5 size-4 shrink-0" />
            <p>
              Wenn es dir nicht gut geht oder du an Suizid denkst: Die Telefonseelsorge ist rund um
              die Uhr kostenlos erreichbar unter <strong className="text-foreground">0800 111 0 111</strong>{" "}
              oder <strong className="text-foreground">0800 111 0 222</strong>.
              Falls du Gefahrstoffe findest, melde sie bitte an die zuständige Behörde. Generell
              kann der Notruf 112 helfen und vermittelt an Polizei, Feuerwehr und Rettungsdienste.
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" size="lg" onClick={() => setLeft(true)}>
            Seite verlassen
          </Button>
          <Button variant="destructive" size="lg" onClick={accept} autoFocus>
            Ich bin volljährig und möchte fortfahren
          </Button>
        </div>
      </section>
    </main>
  )
}
