import { ExternalLinkIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ANIMALS, ANIMAL_SITES, ANIMAL_BY_ID } from "@/data/animals"
import { EVENTS } from "@/data/events"
import { EXPLOSIVES } from "@/data/explosives"
import { HOTSPOTS } from "@/data/hotspots"
import { MINING_SITES } from "@/data/mines"
import { PATHOGEN_SITES } from "@/data/pathogen-sites"
import { PATHOGEN_BY_ID, PATHOGENS } from "@/data/pathogens"
import { PRODUCTS } from "@/data/products"
import { REGION_PROFILES, THEME_BY_ID } from "@/data/regions"
import { SOURCE_KIND_LABEL, SOURCES } from "@/data/sources"
import type { Source } from "@/data/types"

const GROUPS: { title: string; text: string; ids: string[] }[] = [
  {
    title: "Produktionsmengen",
    text: "Der Nenner der Rechnung: Wie viel wird pro Jahr gefördert, hergestellt oder verbraucht?",
    ids: ["usgs-mcs", "kp-stats", "wgc", "cobalt-institute", "methanol-institute", "ember", "faostat", "unodc-wdr", "unodc-crop", "unodc-synthetic", "ibama-agrotoxicos", "tobacco-atlas", "who-alcohol", "who-salt"],
  },
  {
    title: "Todesfälle durch Nutzung",
    text: "Gesundheitsstatistiken mit Todesursachen nach Substanz oder Risikofaktor.",
    ids: ["gbd", "owid-energy", "who-alcohol", "who-tobacco", "who-road", "icct", "who-suicide", "boedeker-2020", "cdc-overdose", "euda", "ons-drugs", "health-canada-opioids", "drogenbeauftragter", "destatis", "owid"],
  },
  {
    title: "Unfälle bei der Beschaffung",
    text: "Arbeitsunfälle, Bergbau und Chemieunfälle.",
    ids: ["ilostat", "delve", "emars", "amnesty-cobalt", "unep-mercury"],
  },
  {
    title: "Kriminalität und Gewalt",
    text: "Konfliktdatenbanken und Recherchen zu organisierter Kriminalität.",
    ids: ["acled", "ucdp", "insight-crime", "inegi", "global-witness", "icc-philippines", "amnesty-death-penalty"],
  },
  {
    title: "Sprengstoffe",
    text: "Explosivwaffen, Munitionslager, gewerbliche Sprengstoffe und Feuerwerk.",
    ids: ["aoav", "small-arms-survey", "usgs-explosives", "bam", "landmine-monitor", "umweltbundesamt", "kba-rueckrufe"],
  },
  {
    title: "Pestizide und Prävention",
    text: "Pestizidsuizide, Verbote als Prävention und Zulassungsstatus der Wirkstoffe.",
    ids: ["mew-2017", "knipe-2017", "who-hhp", "pan-international", "eu-pesticides-db", "epa-pesticides", "iarc-glyphosate", "pops"],
  },
  {
    title: "Krankheitserreger",
    text: "Toten pro Jahr, regionale Verteilung, Übertragung und Risikogruppen der Erreger.",
    ids: ["who-tb", "unaids", "who-hiv", "who-hepatitis", "who-influenza", "who-covid", "who-excess", "who-measles", "who-cholera", "who-typhoid", "who-plague", "who-anthrax", "who-yellowfever", "who-ebola", "who-marburg", "who-lassa", "who-smallpox", "fenner-1988", "who-hpv", "who-diarrhoea", "who-amr", "gram", "who-fungal", "gaffi", "iarc-infections", "iarc-globocan", "cjd-surveillance", "who-prion", "rki", "trba", "who-malaria", "who-dengue", "who-rabies", "who-vector", "gbd"],
  },
  {
    title: "Gefahrstoffe",
    text: "GHS-Einstufung mit H- und P-Sätzen; PubChem bietet eine maschinenlesbare API.",
    ids: ["echa-cl", "gestis", "pubchem"],
  },
  {
    title: "Rohstoffe (Globus)",
    text: "Bergbau, Verarbeitung und Handel von Gold, Silber, Diamanten, Seltenen Erden und Kobalt; Unglücke und Menschenrechtsberichte.",
    ids: ["usgs-mcs", "wgc", "kp-stats", "silver-institute", "iea-minerals", "global-witness", "gw-myanmar-ree", "hrw-marange", "hrw-mining", "emj-grasberg", "daily-maverick-stilfontein", "afp-potosi", "unep-mercury", "msf-zamfara", "cobalt-institute", "amnesty-cobalt", "raid-uk", "wp-kongo-bergbau", "wp-kamoto", "wp-mutanda", "wp-tenke", "wp-huayou", "wp-managem", "wp-moa", "wp-murrin", "wp-ambatovy", "wp-morowali", "wp-kokkola"],
  },
  {
    title: "Wildtiere und Krankheitsüberträger (Globus)",
    text: "Tödliche Tiere: Krankheitsüberträger, Gifttiere, Angriffe und Wildunfälle.",
    ids: ["who-malaria", "who-dengue", "who-vector", "who-rabies", "who-snakebite", "chippaux-2008", "who-schisto", "who-chagas", "who-leish", "who-hat", "who-cchf", "ecdc-tbe", "isaf", "crocbite", "conversation-crocs", "bombieri-2019", "packer-2005", "mongabay-bahraich", "japantimes-bears", "nina-wolves", "iucn-hwc", "pib-wildlife", "dailymirror-elephants", "fenner-1996", "iihs-animals", "wvc-europe"],
  },
  {
    title: "Katastrophen (Globus)",
    text: "Explosionen, Chemie- und Strahlenunfälle, Grubenunglücke, Dammbrüche und Anschläge.",
    ids: ["wp-explosionen", "uems", "ns-halifax", "nps-port-chicago", "csb", "emars", "wp-delft", "wp-bergbau", "wise-tailings", "ranaplaza", "wp-bhopal", "env-minamata", "unscear", "iaea", "wp-kyschtym", "opcw", "hrw-anfal", "wp-lockerbie", "wp-mogadischu-2017", "aoav", "gti", "wp-explosions-en", "wp-munition", "wp-feuerwerk", "wp-pipelines", "wp-industrie", "wp-bergbau-en", "wp-dammbrueche", "wp-banqiao", "wp-vajont", "wp-derna", "wp-einstuerze", "wp-erdrutsche", "wp-methanol", "wp-diethylenglykol", "wp-toxic-oil", "wp-probo-koala", "wp-nyos", "wp-strahlung", "wp-hiroshima", "wp-ghouta", "wp-terror", "wp-terror-de"],
  },
  {
    title: "Seuchenorte (Globus)",
    text: "Studien zu einzelnen Ausbrüchen und Entdeckungen; die übrigen Erregerquellen stehen unter Krankheitserreger.",
    ids: ["meselson-1994", "faria-2014", "satoh-2009", "wp-epidemien", "wp-ehec"],
  },
  {
    title: "Regionen (Globus)",
    text: "Konflikte, Minen, Hunger, Seuchen und Reisewarnungen nach Ort.",
    ids: ["acled", "ucdp", "landmine-monitor", "gti", "ipc", "who-outbreaks", "iaea", "aa-reise"],
  },
  {
    title: "Gefährliche Orte (Globus)",
    text: "Fluchtrouten, vergiftete Städte und Flüsse, Jademinen und Kriminalität an einzelnen Orten.",
    ids: ["unhcr-mittelmeer", "wp-darien", "wp-hpakant", "pureearth", "who-lead", "wp-norilsk", "wp-kabwe", "wp-la-oroya", "wp-dzerzhinsk", "wp-agbogbloshie", "wp-citarum", "wp-ciudad-juarez", "wp-port-moresby"],
  },
]

function usage(id: string): string[] {
  const names = PRODUCTS.filter(
    (p) =>
      p.volumeSourceIds.includes(id) ||
      p.deaths.some((d) => d.sourceIds.includes(id)) ||
      p.hazards?.sourceIds.includes(id) ||
      p.extraction?.sourceIds.includes(id)
  )
    .map((p) => p.name)
    .concat(HOTSPOTS.filter((h) => h.sourceIds.includes(id)).map((h) => h.name))
    .concat(MINING_SITES.filter((m) => m.sourceIds.includes(id)).map((m) => m.name))
    .concat(ANIMALS.filter((a) => a.sourceIds.includes(id)).map((a) => a.name))
    .concat(
      ANIMAL_SITES.filter((a) => a.sourceIds.includes(id)).map(
        (a) => `${ANIMAL_BY_ID[a.animalId].name}: ${a.name}`
      )
    )
    .concat(
      EXPLOSIVES.filter((e) => e.sourceIds.includes(id) || e.hazards?.sourceIds.includes(id)).map(
        (e) => e.name
      )
    )
    .concat(PATHOGENS.filter((p) => p.sourceIds.includes(id)).map((p) => p.name))
    .concat(
      PATHOGEN_SITES.filter((s) => s.sourceIds.includes(id)).map(
        (s) => `${PATHOGEN_BY_ID[s.pathogenId].name}: ${s.name}`
      )
    )
    .concat(EVENTS.filter((e) => e.sourceIds.includes(id)).map((e) => e.title))
    .concat(
      REGION_PROFILES.filter((r) => r.sourceIds.includes(id)).map(
        (r) => `${r.country} (${THEME_BY_ID[r.theme].label})`
      )
    )
  return [...new Set(names)]
}

/** Quellen, die keiner Gruppe zugeordnet sind, landen automatisch unter „Weitere“. */
const GROUPED = new Set(GROUPS.flatMap((g) => g.ids))
const ALL_GROUPS = [
  ...GROUPS,
  {
    title: "Weitere",
    text: "Noch keiner Gruppe zugeordnet.",
    ids: SOURCES.map((s) => s.id).filter((id) => !GROUPED.has(id)),
  },
].filter((g) => g.ids.length > 0)

export function SourcesPage() {
  const byId = Object.fromEntries(SOURCES.map((s) => [s.id, s])) as Record<string, Source>

  return (
    <div className="space-y-6">
      <header className="max-w-3xl space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Quellen</h1>
        <p className="text-muted-foreground">
          Mögliche Datenquellen für DeathPer, sortiert nach dem, wofür sie gebraucht werden. Für
          jeden Wert gilt: konkrete Ausgabe, Tabelle und Bezugsjahr notieren.
        </p>
      </header>

      {ALL_GROUPS.map((g) => (
        <Card key={g.title}>
          <CardHeader>
            <CardTitle>{g.title}</CardTitle>
            <p className="text-sm text-muted-foreground">{g.text}</p>
          </CardHeader>
          <CardContent>
            <ul className="divide-y">
              {g.ids.map((id) => {
                const s = byId[id]
                const used = usage(id)
                return (
                  <li key={id} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:gap-4">
                    <div className="min-w-0 flex-1">
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium hover:underline"
                      >
                        {s.title}
                        <ExternalLinkIcon className="size-3.5 text-muted-foreground" />
                      </a>
                      <p className="text-xs text-muted-foreground">{s.publisher}</p>
                      <p className="mt-1 text-sm">{s.description}</p>
                      {used.length > 0 && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          Verwendet bei: {used.slice(0, 12).join(", ")}
                          {used.length > 12 && ` und ${used.length - 12} weiteren`}
                        </p>
                      )}
                    </div>
                    <Badge variant="outline" className="shrink-0">
                      {SOURCE_KIND_LABEL[s.kind]}
                    </Badge>
                  </li>
                )
              })}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
