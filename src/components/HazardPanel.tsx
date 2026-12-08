import {
  BombIcon,
  CircleAlertIcon,
  CylinderIcon,
  DropletsIcon,
  FishIcon,
  FlameIcon,
  FlameKindlingIcon,
  HeartPulseIcon,
  SkullIcon,
  type LucideIcon,
} from "lucide-react"
import { SourceRefs } from "@/components/SourceRefs"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { GhsPictogram, Hazards } from "@/data/types"

const PICTOGRAMS: Record<GhsPictogram, { icon: LucideIcon; label: string }> = {
  GHS01: { icon: BombIcon, label: "Explosiv" },
  GHS02: { icon: FlameIcon, label: "Entzündbar" },
  GHS03: { icon: FlameKindlingIcon, label: "Oxidierend" },
  GHS04: { icon: CylinderIcon, label: "Gas unter Druck" },
  GHS05: { icon: DropletsIcon, label: "Ätzend" },
  GHS06: { icon: SkullIcon, label: "Akut giftig" },
  GHS07: { icon: CircleAlertIcon, label: "Reizend / gesundheitsschädlich" },
  GHS08: { icon: HeartPulseIcon, label: "Gesundheitsgefahr" },
  GHS09: { icon: FishIcon, label: "Umweltgefährlich" },
}

/** GHS-Piktogramm vereinfacht: rote Raute mit Symbol. `compact` für Listen ohne Beschriftung. */
export function Pictogram({ code, compact = false }: { code: GhsPictogram; compact?: boolean }) {
  const { icon: Icon, label } = PICTOGRAMS[code]
  if (compact) {
    return (
      <span
        title={`${code}: ${label}`}
        className="flex size-7 rotate-45 items-center justify-center border-2 border-red-600 bg-white"
      >
        <Icon className="size-3.5 -rotate-45 text-black" aria-hidden />
        <span className="sr-only">
          {code}: {label}
        </span>
      </span>
    )
  }
  return (
    <figure className="flex w-20 flex-col items-center gap-2 text-center">
      <div className="flex size-12 rotate-45 items-center justify-center border-2 border-red-600 bg-white">
        <Icon className="size-6 -rotate-45 text-black" />
      </div>
      <figcaption className="text-[11px] leading-tight">
        <span className="block font-mono text-muted-foreground">{code}</span>
        {label}
      </figcaption>
    </figure>
  )
}

export function HazardPanel({ hazards }: { hazards: Hazards }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Gefahren- und Sicherheitshinweise
          <Badge variant={hazards.signalWord === "Gefahr" ? "destructive" : "secondary"}>
            {hazards.signalWord}
          </Badge>
        </CardTitle>
        <CardDescription>
          {hazards.basis}. Symbole vereinfacht dargestellt; maßgeblich ist das Sicherheitsdatenblatt.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-wrap gap-4">
          {hazards.pictograms.map((p) => (
            <Pictogram key={p} code={p} />
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <StatementList title="Gefahrenhinweise (H-Sätze)" items={hazards.h} />
          <StatementList title="Sicherheitshinweise (P-Sätze)" items={hazards.p} />
        </div>

        <p>
          <span className="text-xs text-muted-foreground">Quelle: </span>
          <SourceRefs ids={hazards.sourceIds} />
        </p>
      </CardContent>
    </Card>
  )
}

export function StatementList({ title, items }: { title?: string; items: Hazards["h"] }) {
  return (
    <div>
      {title && <h3 className="mb-2 text-sm font-medium">{title}</h3>}
      <dl className="space-y-1.5 text-sm">
        {items.map((s) => (
          <div key={s.code} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-2">
            <dt className="font-mono text-xs leading-5 text-muted-foreground">
              {/* Lange kombinierte Codes nach jedem „+“ umbrechen lassen */}
              {s.code.replaceAll("+", "+​")}
            </dt>
            <dd className="wrap-break-word">{s.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
