import { CauseBadge } from "@/components/CauseBar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CAUSES } from "@/data/causes"

export function MethodologyPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Methodik</h1>
        <p className="text-muted-foreground">
          Wie aus Jahreszahlen ein Wert „Tote pro Produkt“ wird und wo die Grenzen liegen.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Grundformel</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm leading-relaxed">
          <div className="rounded-lg border bg-muted/40 p-4 font-mono text-sm">
            Tote pro Einheit = Tote pro Jahr ÷ Weltproduktion pro Jahr
            <br />
            Tote für deine Menge = Tote pro Einheit × Menge
          </div>
          <p>
            Beispiel Diamant: Pro Jahr werden rund 115 Mio. Karat gefördert, dabei sterben (grob
            geschätzt) etwa 365 Menschen. Das ergibt etwa 3 × 10⁻⁶ Tote pro Karat, also statistisch
            1 Toter pro gut 300.000 Karat.
          </p>
          <p>
            Die Menge an bewegter Erde ist dafür nicht nötig, sie wird nur zur Einordnung angezeigt.
            Ein zweiter Rechenweg ist möglich, wenn Unfallzahlen pro bewegter Tonne vorliegen:
          </p>
          <div className="rounded-lg border bg-muted/40 p-4 font-mono text-sm">
            Tote pro Einheit = Tote pro Tonne bewegtem Material × Tonnen pro Einheit
          </div>
          <p>
            Die Zeit (wie viele Jahre der Abbau dauert) kürzt sich heraus, solange Tote und
            Produktion für denselben Zeitraum gezählt werden.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Spannen statt Einzelwerte</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed">
          <p>
            Jede Angabe hat eine niedrige, eine beste und eine hohe Schätzung. Für die Spanne pro
            Einheit wird kombiniert: niedrig = wenige Tote bei hoher Produktion, hoch = viele Tote
            bei niedriger Produktion.
          </p>
          <p>
            Ursachen, die bekannt, aber nicht bezifferbar sind (z. B. Quecksilbervergiftungen im
            Goldbergbau), werden aufgeführt, aber nicht mitgezählt. Die Summen sind dann
            Untergrenzen.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Phasen und Ursachen</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm leading-relaxed">
          <p>
            Jeder Todesfall gehört zu einer Phase: <strong>Beschaffung</strong> (Abbau, Anbau,
            Herstellung, Schmuggel, Transport) oder <strong>Nutzung</strong> (Konsum, Anwendung,
            Missbrauch). Dazu kommt eine Hauptursache:
          </p>
          <dl className="space-y-3">
            {CAUSES.map((c) => (
              <div key={c.id}>
                <dt>
                  <CauseBadge cause={c.id} />
                </dt>
                <dd className="mt-0.5 pl-3.5 text-muted-foreground">{c.description}</dd>
              </div>
            ))}
          </dl>
          <p>
            Wo ein Tod mehrere Gründe hat, zählt die direkte Ursache als Hauptursache, weitere
            werden als „begünstigt durch“ vermerkt. Beispiel: Eine Methanolvergiftung durch
            gepanschten Schnaps ist Produktgefahr (das Gift tötet), begünstigt durch Kriminalität
            (die Panscherei).
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Grenzen</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>
              Todesfälle im Kleinbergbau und durch Kriminalität werden kaum systematisch erfasst.
              Hier gibt es oft nur Hochrechnungen aus Einzelberichten.
            </li>
            <li>
              Zuordnung ist schwierig: Kartelle handeln mit vielen Drogen, Minen fördern oft mehrere
              Rohstoffe. Ohne Aufteilung werden Tote doppelt gezählt.
            </li>
            <li>
              Durchschnittswerte verwischen Unterschiede: Ein Gramm Gold aus einer kanadischen
              Industriemine hat ein anderes Risiko als eines aus illegalem Abbau im Amazonas.
            </li>
            <li>
              Seltene Katastrophen (z. B. Beirut 2020) prägen die Mittelwerte stark. Der
              Betrachtungszeitraum sollte deshalb immer angegeben werden.
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
