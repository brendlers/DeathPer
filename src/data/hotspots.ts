import {
  BombIcon,
  FlaskConicalIcon,
  MountainIcon,
  PawPrintIcon,
  PickaxeIcon,
  RadiationIcon,
  SirenIcon,
  SwordsIcon,
  VirusIcon,
  type LucideIcon,
} from "lucide-react"

export type DangerId =
  | "strahlung"
  | "krieg"
  | "blindgaenger"
  | "kriminalitaet"
  | "tiere"
  | "natur"
  | "krankheit"
  | "chemie"
  | "bergbau"

export interface DangerMeta {
  id: DangerId
  label: string
  icon: LucideIcon
}

export const DANGERS: DangerMeta[] = [
  { id: "strahlung", label: "Strahlung", icon: RadiationIcon },
  { id: "krieg", label: "Krieg & Terror", icon: SwordsIcon },
  { id: "blindgaenger", label: "Minen & Blindgänger", icon: BombIcon },
  { id: "kriminalitaet", label: "Kriminalität", icon: SirenIcon },
  { id: "tiere", label: "Wildtiere", icon: PawPrintIcon },
  { id: "natur", label: "Naturgewalten", icon: MountainIcon },
  { id: "krankheit", label: "Krankheit & Hunger", icon: VirusIcon },
  { id: "chemie", label: "Gift & Chemie", icon: FlaskConicalIcon },
  { id: "bergbau", label: "Bergbau", icon: PickaxeIcon },
]

export const DANGER_BY_ID = Object.fromEntries(DANGERS.map((d) => [d.id, d])) as Record<
  DangerId,
  DangerMeta
>

export interface RegionDanger {
  type: DangerId
  label: string
  detail: string
  /** 1 = vorhanden, 2 = erheblich, 3 = extrem */
  level: 1 | 2 | 3
}

export interface Hotspot {
  id: string
  name: string
  country: string
  /** ISO-3166-numerisch wie in world-atlas, zum Hervorheben der Länderfläche. */
  countryIds: string[]
  lat: number
  lon: number
  /** Redaktionelle Gesamteinschätzung 1–5. */
  severity: 1 | 2 | 3 | 4 | 5
  summary: string
  dangers: RegionDanger[]
  productIds?: string[]
  sourceIds: string[]
}

export const SEVERITY_LABEL: Record<Hotspot["severity"], string> = {
  1: "gering",
  2: "erhöht",
  3: "hoch",
  4: "sehr hoch",
  5: "extrem",
}

/**
 * STARTDATEN – redaktionelle Einschätzungen auf Basis allgemein bekannter Fakten.
 * Lagen in Kriegs- und Krisengebieten ändern sich schnell; vor Veröffentlichung prüfen.
 */
export const HOTSPOTS: Hotspot[] = [
  {
    id: "tschernobyl",
    name: "Sperrzone Tschernobyl",
    country: "Ukraine",
    countryIds: ["804"],
    lat: 51.389,
    lon: 30.099,
    severity: 4,
    summary:
      "30-Kilometer-Zone um das 1986 explodierte Kernkraftwerk. Seit 2022 zusätzlich Kriegsgebiet: Russische Truppen besetzten die Zone und gruben Stellungen in den verstrahlten Roten Wald.",
    dangers: [
      {
        type: "strahlung",
        label: "Radioaktive Hotspots",
        detail:
          "Der Rote Wald und einzelne Stellen sind weiterhin stark kontaminiert; die Strahlung liegt dort um ein Vielfaches über dem Normalwert.",
        level: 3,
      },
      {
        type: "blindgaenger",
        label: "Minen und Blindgänger",
        detail:
          "Nach der Besetzung 2022 wurden Teile der Zone vermint. 2025 traf eine Drohne die Schutzhülle über dem Reaktor.",
        level: 3,
      },
      {
        type: "tiere",
        label: "Wildtiere",
        detail:
          "Ohne Menschen haben sich Wölfe, Wildschweine, Luchse und Braunbären ausgebreitet. Tollwut ist in der Ukraine verbreitet.",
        level: 2,
      },
      {
        type: "natur",
        label: "Waldbrände und Ruinen",
        detail:
          "Brände wirbeln radioaktive Partikel auf, zuletzt großflächig 2020. Gebäude in Prypjat sind einsturzgefährdet.",
        level: 2,
      },
      {
        type: "kriminalitaet",
        label: "Plünderer und illegale Besucher",
        detail:
          "Über Jahrzehnte wurden Metall und verstrahlte Gegenstände illegal aus der Zone geschafft.",
        level: 1,
      },
    ],
    productIds: ["atomstrom"],
    sourceIds: ["iaea", "landmine-monitor"],
  },
  {
    id: "fukushima",
    name: "Fukushima Daiichi",
    country: "Japan",
    countryIds: ["392"],
    lat: 37.421,
    lon: 141.033,
    severity: 2,
    summary:
      "2011 zerstörten Erdbeben und Tsunami das Kraftwerk, drei Reaktoren schmolzen. Der Großteil der Sperrzone ist wieder freigegeben, einige Gebiete bleiben gesperrt.",
    dangers: [
      {
        type: "strahlung",
        label: "Restbelastung",
        detail: "In den verbliebenen Sperrgebieten ist die Strahlung weiter erhöht; der Rückbau dauert Jahrzehnte.",
        level: 2,
      },
      {
        type: "natur",
        label: "Erdbeben und Tsunami",
        detail: "Die Küste liegt in einer der seismisch aktivsten Regionen der Welt.",
        level: 3,
      },
      {
        type: "tiere",
        label: "Wildschweine",
        detail: "In verlassenen Orten haben sich Wildschweine stark vermehrt.",
        level: 1,
      },
    ],
    productIds: ["atomstrom"],
    sourceIds: ["iaea"],
  },
  {
    id: "karatschai",
    name: "Karatschai-See / Majak",
    country: "Russland",
    countryIds: ["643"],
    lat: 55.68,
    lon: 60.8,
    severity: 3,
    summary:
      "In den See leitete die Atomanlage Majak jahrzehntelang radioaktiven Abfall. Er galt als einer der am stärksten verseuchten Orte der Erde und wurde bis 2015 zubetoniert.",
    dangers: [
      {
        type: "strahlung",
        label: "Atommüll",
        detail:
          "Am Ufer konnte früher schon ein kurzer Aufenthalt tödlich sein. Die Region ist bis heute belastet.",
        level: 3,
      },
      {
        type: "chemie",
        label: "Kyschtym-Unfall",
        detail: "1957 explodierte hier ein Tank mit Atommüll, einer der schwersten Atomunfälle der Geschichte.",
        level: 2,
      },
    ],
    productIds: ["atomstrom"],
    sourceIds: ["iaea"],
  },
  {
    id: "semipalatinsk",
    name: "Semipalatinsk-Testgelände",
    country: "Kasachstan",
    countryIds: ["398"],
    lat: 50.43,
    lon: 77.8,
    severity: 2,
    summary:
      "Auf dem „Polygon“ zündete die Sowjetunion von 1949 bis 1989 rund 450 Atombomben, viele davon oberirdisch, ohne die Bevölkerung zu evakuieren.",
    dangers: [
      {
        type: "strahlung",
        label: "Strahlenbelastung",
        detail: "Einzelne Testkrater sind noch stark belastet; in der Umgebung sind Krebs und Fehlbildungen häufiger.",
        level: 2,
      },
    ],
    sourceIds: ["iaea"],
  },
  {
    id: "bikini",
    name: "Bikini-Atoll",
    country: "Marshallinseln",
    countryIds: [],
    lat: 11.6,
    lon: 165.38,
    severity: 2,
    summary:
      "Die USA zündeten hier 1946–1958 23 Atomwaffen. Die Bewohner wurden umgesiedelt und können bis heute nicht zurückkehren.",
    dangers: [
      {
        type: "strahlung",
        label: "Belastete Nahrungskette",
        detail: "Cäsium-137 in Boden, Kokosnüssen und Fisch macht eine dauerhafte Besiedlung unsicher.",
        level: 2,
      },
    ],
    sourceIds: ["iaea"],
  },
  {
    id: "donbas",
    name: "Front im Donbas",
    country: "Ukraine",
    countryIds: ["804"],
    lat: 48.3,
    lon: 37.9,
    severity: 5,
    summary:
      "Hauptfront des russischen Angriffskriegs. Drohnen, Artillerie und Gleitbomben machen jede Bewegung im Frontgebiet lebensgefährlich.",
    dangers: [
      {
        type: "krieg",
        label: "Kampfhandlungen",
        detail: "Drohnen jagen gezielt Fahrzeuge und Menschen bis weit hinter die Frontlinie.",
        level: 3,
      },
      {
        type: "blindgaenger",
        label: "Minenfelder",
        detail: "Die Ukraine gilt als eines der am stärksten verminten Länder der Welt.",
        level: 3,
      },
    ],
    sourceIds: ["acled", "ucdp", "landmine-monitor"],
  },
  {
    id: "gaza",
    name: "Gazastreifen",
    country: "Palästinensische Gebiete",
    countryIds: ["275"],
    lat: 31.42,
    lon: 34.37,
    severity: 5,
    summary:
      "Seit dem Krieg ab Oktober 2023 ist der Großteil der Gebäude beschädigt oder zerstört. Die Versorgung mit Nahrung, Wasser und Medizin ist zusammengebrochen.",
    dangers: [
      {
        type: "krieg",
        label: "Kriegshandlungen",
        detail: "Zehntausende Tote; die Lage ist auch bei Waffenruhen instabil.",
        level: 3,
      },
      {
        type: "krankheit",
        label: "Hunger und Seuchen",
        detail: "2025 stellte die IPC für Teile des Gebiets eine Hungersnot fest.",
        level: 3,
      },
      {
        type: "blindgaenger",
        label: "Blindgänger in Trümmern",
        detail: "Nicht explodierte Munition liegt in großen Mengen unter dem Schutt.",
        level: 3,
      },
    ],
    sourceIds: ["ucdp", "ipc"],
  },
  {
    id: "darfur",
    name: "Darfur / El Fasher",
    country: "Sudan",
    countryIds: ["729"],
    lat: 13.63,
    lon: 25.35,
    severity: 5,
    summary:
      "Im Bürgerkrieg zwischen Armee und RSF-Miliz ist Darfur erneut Schauplatz ethnischer Massaker. Der Sudan erlebt die größte Vertreibungskrise der Welt.",
    dangers: [
      {
        type: "krieg",
        label: "Bürgerkrieg und Massaker",
        detail: "Belagerungen, Angriffe auf Zivilisten und Lager für Vertriebene.",
        level: 3,
      },
      {
        type: "krankheit",
        label: "Hungersnot und Cholera",
        detail: "Für mehrere Gebiete wurde eine Hungersnot festgestellt; Cholera breitet sich aus.",
        level: 3,
      },
    ],
    sourceIds: ["acled", "ipc", "who-outbreaks"],
  },
  {
    id: "kivu",
    name: "Nord-Kivu / Goma",
    country: "DR Kongo",
    countryIds: ["180"],
    lat: -1.679,
    lon: 29.222,
    severity: 5,
    summary:
      "Über hundert bewaffnete Gruppen kämpfen im Osten des Kongo um Land und Bodenschätze wie Coltan und Gold. Anfang 2025 nahm die M23-Miliz Goma ein.",
    dangers: [
      {
        type: "krieg",
        label: "Bewaffnete Gruppen",
        detail: "Massaker, Vertreibung und sexuelle Gewalt sind seit Jahrzehnten verbreitet.",
        level: 3,
      },
      {
        type: "krankheit",
        label: "Ebola, Mpox, Cholera",
        detail: "Die Region ist Ausgangspunkt wiederkehrender Epidemien.",
        level: 3,
      },
      {
        type: "natur",
        label: "Vulkan Nyiragongo",
        detail: "Einer der aktivsten Vulkane Afrikas mit Lavasee; 2021 erreichte Lava die Stadtränder von Goma.",
        level: 2,
      },
      {
        type: "bergbau",
        label: "Handgegrabene Minen",
        detail: "Coltan und Gold werden ohne Sicherung in Schächten und Gruben abgebaut.",
        level: 2,
      },
    ],
    productIds: ["gold"],
    sourceIds: ["acled", "who-outbreaks", "global-witness"],
  },
  {
    id: "kolwezi",
    name: "Kolwezi (Kupfergürtel)",
    country: "DR Kongo",
    countryIds: ["180"],
    lat: -10.715,
    lon: 25.466,
    severity: 4,
    summary:
      "Zentrum des weltweiten Kobaltabbaus. Neben Industrieminen graben Zehntausende Menschen, darunter Kinder, in ungesicherten Schächten.",
    dangers: [
      {
        type: "bergbau",
        label: "Einstürze",
        detail: "Handgegrabene Tunnel brechen regelmäßig ein, die Toten werden selten gezählt.",
        level: 3,
      },
      {
        type: "chemie",
        label: "Schwermetallstaub",
        detail: "Kobalt- und Metallstaub sowie saures Grubenwasser belasten Arbeiter und Anwohner.",
        level: 2,
      },
      {
        type: "krieg",
        label: "Gewalt bei Räumungen",
        detail: "Sicherheitskräfte und Militär vertreiben Kleinschürfer gewaltsam von Konzessionen.",
        level: 1,
      },
    ],
    productIds: ["kobalt"],
    sourceIds: ["amnesty-cobalt", "delve"],
  },
  {
    id: "sahel",
    name: "Zentraler Sahel",
    country: "Burkina Faso / Mali",
    countryIds: ["854", "466"],
    lat: 13.5,
    lon: -1.0,
    severity: 5,
    summary:
      "Dschihadistische Gruppen kontrollieren weite Teile des Landes. Burkina Faso führte zuletzt den Global Terrorism Index an.",
    dangers: [
      {
        type: "krieg",
        label: "Terror und Massaker",
        detail: "Angriffe auf Dörfer, Militärposten und Konvois; auch Armee und Milizen töten Zivilisten.",
        level: 3,
      },
      {
        type: "bergbau",
        label: "Goldminen als Kriegskasse",
        detail: "Kleinbergbau finanziert bewaffnete Gruppen; Minen sind häufig Ziel von Angriffen.",
        level: 2,
      },
      {
        type: "natur",
        label: "Hitze und Dürre",
        detail: "Temperaturen über 45 °C und wiederkehrende Dürren.",
        level: 2,
      },
    ],
    productIds: ["gold"],
    sourceIds: ["gti", "acled"],
  },
  {
    id: "mogadischu",
    name: "Mogadischu / Golf von Aden",
    country: "Somalia",
    countryIds: ["706"],
    lat: 2.05,
    lon: 45.32,
    severity: 4,
    summary:
      "Die Al-Shabaab-Miliz verübt regelmäßig Anschläge in der Hauptstadt. Vor der Küste ist die Piraterie zurückgekehrt.",
    dangers: [
      {
        type: "krieg",
        label: "Anschläge",
        detail: "Autobomben und Angriffe auf Hotels, Märkte und Regierungsgebäude.",
        level: 3,
      },
      {
        type: "kriminalitaet",
        label: "Piraterie und Entführungen",
        detail: "Seit 2023 wieder vermehrt Kaperungen von Schiffen.",
        level: 2,
      },
      {
        type: "natur",
        label: "Dürren",
        detail: "Wiederkehrende Dürren mit Hungerkrisen.",
        level: 2,
      },
    ],
    sourceIds: ["gti", "acled", "aa-reise"],
  },
  {
    id: "haiti",
    name: "Port-au-Prince",
    country: "Haiti",
    countryIds: ["332"],
    lat: 18.594,
    lon: -72.307,
    severity: 5,
    summary:
      "Bewaffnete Banden kontrollieren den Großteil der Hauptstadt. Staat und Gesundheitssystem sind weitgehend zusammengebrochen.",
    dangers: [
      {
        type: "kriminalitaet",
        label: "Bandengewalt",
        detail: "Morde, Massenentführungen und Brandschatzungen ganzer Viertel.",
        level: 3,
      },
      {
        type: "krankheit",
        label: "Cholera und Hunger",
        detail: "Cholera ist zurück, Millionen Menschen hungern.",
        level: 2,
      },
      {
        type: "natur",
        label: "Erdbeben und Hurrikane",
        detail: "Das Beben von 2010 tötete über 200.000 Menschen.",
        level: 2,
      },
    ],
    sourceIds: ["acled", "ipc", "aa-reise"],
  },
  {
    id: "sinaloa",
    name: "Culiacán, Sinaloa",
    country: "Mexiko",
    countryIds: ["484"],
    lat: 24.809,
    lon: -107.394,
    severity: 4,
    summary:
      "Heimat des Sinaloa-Kartells. Seit 2024 bekriegen sich zwei Fraktionen, die Stadt erlebt eine Welle von Morden und Verschleppungen.",
    dangers: [
      {
        type: "kriminalitaet",
        label: "Kartellkrieg",
        detail: "Schießereien, öffentlich zur Schau gestellte Leichen, Straßensperren durch Bewaffnete.",
        level: 3,
      },
      {
        type: "kriminalitaet",
        label: "Verschwundene",
        detail: "In Mexiko gelten über 100.000 Menschen als verschwunden.",
        level: 2,
      },
    ],
    productIds: ["kokain", "methamphetamin", "fentanyl", "heroin"],
    sourceIds: ["inegi", "insight-crime"],
  },
  {
    id: "catatumbo",
    name: "Catatumbo",
    country: "Kolumbien",
    countryIds: ["170"],
    lat: 8.6,
    lon: -72.9,
    severity: 4,
    summary:
      "Grenzregion zu Venezuela mit einer der größten Kokaanbauflächen Kolumbiens. Anfang 2025 eskalierten Kämpfe zwischen ELN und FARC-Dissidenten; Zehntausende Menschen flohen.",
    dangers: [
      {
        type: "krieg",
        label: "Kämpfe bewaffneter Gruppen",
        detail: "ELN und FARC-Dissidenten kämpfen um Koka, Schmuggelrouten und die Grenze.",
        level: 3,
      },
      {
        type: "blindgaenger",
        label: "Landminen",
        detail: "Um Kokafelder und Lager verlegte Minen töten und verstümmeln Bauern und Soldaten.",
        level: 2,
      },
      {
        type: "kriminalitaet",
        label: "Erpressung und Morde",
        detail: "Morde an Gemeindevertretern und ehemaligen Kämpfern sind häufig.",
        level: 2,
      },
    ],
    productIds: ["kokain"],
    sourceIds: ["unodc-crop", "acled", "insight-crime", "landmine-monitor"],
  },
  {
    id: "shan",
    name: "Shan-Staat (Goldenes Dreieck)",
    country: "Myanmar",
    countryIds: ["104"],
    lat: 21.3,
    lon: 99.2,
    severity: 4,
    summary:
      "Bergland an der Grenze zu Thailand, Laos und China. Hier liegt das Zentrum des asiatischen Opiumanbaus und die größte Methamphetamin-Produktion der Welt, geschützt von Milizen. Seit dem Putsch 2021 herrscht Bürgerkrieg.",
    dangers: [
      {
        type: "krieg",
        label: "Bürgerkrieg",
        detail: "Luftangriffe der Armee und Kämpfe zwischen ethnischen Milizen.",
        level: 3,
      },
      {
        type: "kriminalitaet",
        label: "Drogenlabore und Betrugsfabriken",
        detail: "Milizen schützen Methamphetamin-Labore; in Grenzstädten werden Menschen in Online-Betrugszentren festgehalten.",
        level: 3,
      },
      {
        type: "blindgaenger",
        label: "Landminen",
        detail: "Myanmar meldete 2023 die meisten Minenopfer der Welt.",
        level: 2,
      },
    ],
    productIds: ["heroin", "methamphetamin", "ketamin"],
    sourceIds: ["unodc-crop", "unodc-synthetic", "landmine-monitor", "acled"],
  },
  {
    id: "guayaquil",
    name: "Guayaquil",
    country: "Ecuador",
    countryIds: ["218"],
    lat: -2.19,
    lon: -79.89,
    severity: 4,
    summary:
      "Über den Hafen von Guayaquil läuft ein großer Teil des Kokains nach Europa. Ecuador wurde binnen weniger Jahre von einem ruhigen Land zu einem der gewalttätigsten Lateinamerikas.",
    dangers: [
      {
        type: "kriminalitaet",
        label: "Bandenkriege",
        detail: "Massaker in Gefängnissen, Auftragsmorde, Erpressung von Geschäften.",
        level: 3,
      },
    ],
    productIds: ["kokain"],
    sourceIds: ["insight-crime", "unodc-wdr"],
  },
  {
    id: "yanomami",
    name: "Gebiet der Yanomami",
    country: "Brasilien / Venezuela",
    countryIds: ["076", "862"],
    lat: 2.5,
    lon: -63.5,
    severity: 4,
    summary:
      "Zehntausende illegale Goldsucher drangen in das Schutzgebiet ein. 2023 rief Brasilien wegen Hunger und Krankheit einen Gesundheitsnotstand aus.",
    dangers: [
      {
        type: "kriminalitaet",
        label: "Illegale Goldsucher",
        detail: "Bewaffnete Garimpeiros, teils mit Verbindungen zu Drogenbanden, greifen Dörfer an.",
        level: 3,
      },
      {
        type: "chemie",
        label: "Quecksilber",
        detail: "Quecksilber aus dem Goldabbau vergiftet Flüsse und Fische.",
        level: 2,
      },
      {
        type: "krankheit",
        label: "Malaria und Unterernährung",
        detail: "Abgeholzte Flächen und Wasserlöcher fördern Malaria; Kinder sterben an Hunger.",
        level: 3,
      },
    ],
    productIds: ["gold"],
    sourceIds: ["insight-crime", "unep-mercury"],
  },
  {
    id: "rinconada",
    name: "La Rinconada",
    country: "Peru",
    countryIds: ["604"],
    lat: -14.63,
    lon: -69.45,
    severity: 3,
    summary:
      "Die höchstgelegene Stadt der Welt (≈ 5.100 m) lebt vom Goldabbau. Viele Bergleute arbeiten ohne Lohn und dürfen am Monatsende Erz für sich behalten.",
    dangers: [
      {
        type: "bergbau",
        label: "Ungesicherte Stollen",
        detail: "Einstürze, Sprengunfälle und Kohlenmonoxid in engen Gängen.",
        level: 3,
      },
      {
        type: "chemie",
        label: "Quecksilber",
        detail: "Gold wird mit Quecksilber gebunden und dann abgebrannt; die Dämpfe ziehen durch die Stadt.",
        level: 2,
      },
      {
        type: "natur",
        label: "Höhe und Kälte",
        detail: "Sauerstoffmangel, Frost und keine Kanalisation.",
        level: 2,
      },
    ],
    productIds: ["gold"],
    sourceIds: ["unep-mercury", "delve"],
  },
  {
    id: "laos",
    name: "Ebene der Tonkrüge",
    country: "Laos",
    countryIds: ["418"],
    lat: 19.43,
    lon: 103.15,
    severity: 3,
    summary:
      "Laos ist das pro Kopf am stärksten bombardierte Land der Geschichte. Die USA warfen zwischen 1964 und 1973 über 2 Millionen Tonnen Bomben ab.",
    dangers: [
      {
        type: "blindgaenger",
        label: "Streumunition",
        detail:
          "Ein großer Teil der Submunitionen explodierte nicht. Sie töten bis heute Bauern und Kinder, die sie beim Pflügen oder Spielen finden.",
        level: 3,
      },
    ],
    sourceIds: ["landmine-monitor"],
  },
  {
    id: "beirut",
    name: "Hafen von Beirut",
    country: "Libanon",
    countryIds: ["422"],
    lat: 33.901,
    lon: 35.519,
    severity: 2,
    summary:
      "Am 4. August 2020 explodierten 2.750 Tonnen Ammoniumnitrat, die jahrelang ungesichert im Hafen gelagert hatten. Über 200 Menschen starben.",
    dangers: [
      {
        type: "chemie",
        label: "Explosionskatastrophe 2020",
        detail: "Eine der größten nicht-nuklearen Explosionen der Geschichte; große Teile der Stadt wurden beschädigt.",
        level: 2,
      },
      {
        type: "krieg",
        label: "Luftangriffe",
        detail: "Im Konflikt zwischen Israel und der Hisbollah wurde Beirut 2024 wiederholt bombardiert.",
        level: 2,
      },
    ],
    productIds: ["ammoniumnitrat"],
    sourceIds: ["acled", "emars"],
  },
  {
    id: "bhopal",
    name: "Bhopal",
    country: "Indien",
    countryIds: ["356"],
    lat: 23.28,
    lon: 77.41,
    severity: 2,
    summary:
      "1984 trat in einer Pestizidfabrik von Union Carbide Methylisocyanat aus. Tausende starben in der ersten Nacht, Hunderttausende wurden geschädigt.",
    dangers: [
      {
        type: "chemie",
        label: "Altlasten",
        detail: "Das Fabrikgelände ist bis heute nicht saniert; Gift sickert ins Grundwasser der Nachbarschaft.",
        level: 2,
      },
    ],
    productIds: ["pestizide"],
    sourceIds: ["emars"],
  },
  {
    id: "centralia",
    name: "Centralia",
    country: "USA",
    countryIds: ["840"],
    lat: 40.8,
    lon: -76.34,
    severity: 1,
    summary:
      "Unter der fast verlassenen Kleinstadt brennt seit 1962 ein Kohleflöz. Aus Rissen im Boden steigt Rauch auf.",
    dangers: [
      {
        type: "chemie",
        label: "Giftige Gase",
        detail: "Kohlenmonoxid und Kohlendioxid treten aus dem Boden aus.",
        level: 2,
      },
      {
        type: "natur",
        label: "Erdabsenkungen",
        detail: "Hohlräume unter der Oberfläche können plötzlich einbrechen.",
        level: 1,
      },
    ],
    productIds: ["kohlestrom"],
    sourceIds: ["aa-reise"],
  },
  {
    id: "darvaza",
    name: "Darvaza-Gaskrater",
    country: "Turkmenistan",
    countryIds: ["795"],
    lat: 40.25,
    lon: 58.44,
    severity: 1,
    summary:
      "Das „Tor zur Hölle“: ein brennender Gaskrater in der Karakum-Wüste, der vermutlich seit den 1970er-Jahren brennt.",
    dangers: [
      {
        type: "chemie",
        label: "Brennendes Erdgas",
        detail: "Der Kraterrand ist ungesichert, die Hitze am Rand enorm.",
        level: 1,
      },
      {
        type: "natur",
        label: "Wüste",
        detail: "Abgelegen, im Sommer über 45 °C.",
        level: 1,
      },
    ],
    productIds: ["gasstrom"],
    sourceIds: ["aa-reise"],
  },
  {
    id: "danakil",
    name: "Danakil-Senke / Dallol",
    country: "Äthiopien",
    countryIds: ["231"],
    lat: 14.24,
    lon: 40.3,
    severity: 3,
    summary:
      "Einer der heißesten bewohnten Orte der Erde, über 100 Meter unter dem Meeresspiegel. Säureseen, giftige Gase und ein aktiver Lavasee.",
    dangers: [
      {
        type: "natur",
        label: "Extreme Hitze und Vulkane",
        detail: "Jahresmittel um 35 °C; der Vulkan Erta Ale hat einen offenen Lavasee.",
        level: 3,
      },
      {
        type: "chemie",
        label: "Säure und giftige Gase",
        detail: "Die Quellen von Dallol sind stark sauer; in Senken sammeln sich giftige Gase.",
        level: 2,
      },
      {
        type: "kriminalitaet",
        label: "Überfälle",
        detail: "2012 wurden Touristen nahe der eritreischen Grenze überfallen und getötet.",
        level: 1,
      },
    ],
    sourceIds: ["aa-reise"],
  },
  {
    id: "nyos",
    name: "Nyos-See",
    country: "Kamerun",
    countryIds: ["120"],
    lat: 6.438,
    lon: 10.298,
    severity: 1,
    summary:
      "1986 entwich aus dem Kratersee plötzlich eine riesige Wolke Kohlendioxid und erstickte über 1.700 Menschen im Schlaf. Heute entgasen Rohre den See kontrolliert.",
    dangers: [
      {
        type: "natur",
        label: "Gasausbruch (limnische Eruption)",
        detail: "Ohne die Entgasung könnte sich erneut CO₂ am Seegrund ansammeln.",
        level: 1,
      },
    ],
    sourceIds: ["wp-nyos"],
  },
  {
    id: "deathvalley",
    name: "Death Valley",
    country: "USA",
    countryIds: ["840"],
    lat: 36.46,
    lon: -116.87,
    severity: 2,
    summary:
      "Hier wurde mit 56,7 °C die höchste Lufttemperatur der Erde gemessen. Jedes Jahr sterben Besucher, die die Hitze unterschätzen.",
    dangers: [
      {
        type: "natur",
        label: "Hitze und Austrocknung",
        detail: "Im Sommer über 50 °C; Autopannen abseits der Straßen enden oft tödlich.",
        level: 3,
      },
      {
        type: "tiere",
        label: "Klapperschlangen und Skorpione",
        detail: "Vor allem nachts und in Felsspalten aktiv.",
        level: 1,
      },
    ],
    sourceIds: ["aa-reise"],
  },
  {
    id: "everest",
    name: "Mount Everest",
    country: "Nepal / China",
    countryIds: ["524", "156"],
    lat: 27.988,
    lon: 86.925,
    severity: 3,
    summary:
      "Über 300 Menschen sind am höchsten Berg der Welt gestorben. Viele Leichen liegen noch am Berg, weil eine Bergung zu gefährlich ist.",
    dangers: [
      {
        type: "natur",
        label: "Höhe, Kälte, Lawinen",
        detail: "Oberhalb von 8.000 m („Todeszone“) reicht der Sauerstoff nicht zum Überleben auf Dauer.",
        level: 3,
      },
    ],
    sourceIds: ["aa-reise"],
  },
  {
    id: "sundarbans",
    name: "Sundarbans",
    country: "Bangladesch / Indien",
    countryIds: ["050", "356"],
    lat: 21.95,
    lon: 89.18,
    severity: 3,
    summary:
      "Größter Mangrovenwald der Erde. Die hier lebenden Bengal-Tiger greifen regelmäßig Fischer und Honigsammler an.",
    dangers: [
      {
        type: "tiere",
        label: "Tiger und Krokodile",
        detail: "Tiger töten jedes Jahr Menschen; dazu Leistenkrokodile und Giftschlangen.",
        level: 3,
      },
      {
        type: "natur",
        label: "Zyklone und Sturmfluten",
        detail: "Der Golf von Bengalen ist eine der zyklonreichsten Regionen der Welt.",
        level: 2,
      },
    ],
    sourceIds: ["aa-reise"],
  },
  {
    id: "queimada",
    name: "Ilha da Queimada Grande",
    country: "Brasilien",
    countryIds: ["076"],
    lat: -24.487,
    lon: -46.674,
    severity: 3,
    summary:
      "Die „Schlangeninsel“ ist Heimat der Goldenen Lanzenotter, die nur hier vorkommt. Betreten ist verboten, nur Forscher dürfen mit Genehmigung an Land.",
    dangers: [
      {
        type: "tiere",
        label: "Goldene Lanzenotter",
        detail: "Hochgiftig und auf der kleinen Insel extrem häufig.",
        level: 3,
      },
    ],
    sourceIds: ["aa-reise"],
  },
  {
    id: "topend",
    name: "Top End, Northern Territory",
    country: "Australien",
    countryIds: ["036"],
    lat: -12.46,
    lon: 130.84,
    severity: 2,
    summary:
      "Flüsse und Küsten sind Revier von Leistenkrokodilen, im Meer treiben in der Regenzeit Würfelquallen.",
    dangers: [
      {
        type: "tiere",
        label: "Krokodile und Würfelquallen",
        detail: "Baden ist an vielen Stellen lebensgefährlich, auch wo es harmlos aussieht.",
        level: 3,
      },
      {
        type: "natur",
        label: "Zyklone",
        detail: "In der Regenzeit von November bis April.",
        level: 1,
      },
    ],
    sourceIds: ["aa-reise"],
  },
  // ───────────── Runde 6 ─────────────
  {
    id: "darien",
    name: "Darién-Lücke",
    country: "Panama / Kolumbien",
    countryIds: ["591", "170"],
    lat: 8.1,
    lon: -77.4,
    severity: 4,
    summary:
      "Straßenloser Regenwald zwischen Kolumbien und Panama, über den Migranten aus Südamerika, der Karibik und Asien nach Norden laufen. 2023 durchquerten ihn über 500.000 Menschen, so viele wie nie; seit 2025 ist die Zahl stark gefallen.",
    dangers: [
      {
        type: "natur",
        label: "Flüsse, Schlamm und Hitze",
        detail: "Tagelange Märsche durch Sumpf und steile Hänge; Sturzfluten reißen Menschen in den Flüssen mit.",
        level: 3,
      },
      {
        type: "kriminalitaet",
        label: "Raub und sexuelle Gewalt",
        detail: "Bewaffnete Gruppen und Schlepper kontrollieren die Route; Ärzte berichten von Hunderten Vergewaltigungen pro Jahr.",
        level: 3,
      },
      {
        type: "tiere",
        label: "Giftschlangen",
        detail: "Lanzenottern im Unterholz, Hilfe ist Tage entfernt.",
        level: 1,
      },
    ],
    sourceIds: ["wp-darien"],
  },
  {
    id: "mittelmeer",
    name: "Zentrales Mittelmeer",
    country: "Meer zwischen Libyen, Tunesien und Italien",
    countryIds: [],
    lat: 34.6,
    lon: 13.6,
    severity: 4,
    summary:
      "Die tödlichste Fluchtroute der Welt. Seit 2014 sind im Mittelmeer über 30.000 Menschen gestorben oder verschwunden, die meisten zwischen Libyen und Italien. Viele Boote sind überladene Schlauchboote oder alte Fischkutter.",
    dangers: [
      {
        type: "natur",
        label: "Ertrinken",
        detail: "Kentern, Motorschaden, Wetter; viele Tote werden nie gefunden.",
        level: 3,
      },
      {
        type: "kriminalitaet",
        label: "Schlepper und Lager",
        detail: "In Libyen berichten Überlebende von Erpressung, Folter und Zwangsarbeit vor der Überfahrt.",
        level: 3,
      },
    ],
    sourceIds: ["unhcr-mittelmeer"],
  },
  {
    id: "hpakant",
    name: "Jademinen von Hpakant",
    country: "Myanmar",
    countryIds: ["104"],
    lat: 25.61,
    lon: 96.31,
    severity: 4,
    summary:
      "Größtes Jadeabbaugebiet der Welt im Kachin-Staat. Bagger türmen Abraum zu Bergen, auf denen Tagelöhner nach Resten suchen. Am 2. Juli 2020 rutschte eine Halde in einen Grubensee und riss über 170 Menschen in den Tod.",
    dangers: [
      {
        type: "bergbau",
        label: "Erdrutsche auf Abraumhalden",
        detail: "In der Regenzeit brechen Halden fast jedes Jahr ab; Tote unter den Sammlern werden selten vollständig gezählt.",
        level: 3,
      },
      {
        type: "krieg",
        label: "Bürgerkrieg",
        detail: "Armee und Kachin-Unabhängigkeitsarmee kämpfen um das Gebiet und die Einnahmen aus der Jade.",
        level: 2,
      },
      {
        type: "krankheit",
        label: "Heroin und HIV",
        detail: "Heroin ist in den Minenlagern billig; geteilte Spritzen verbreiten HIV und Hepatitis.",
        level: 2,
      },
    ],
    productIds: ["heroin"],
    sourceIds: ["wp-hpakant", "global-witness"],
  },
  {
    id: "ciudad-juarez",
    name: "Ciudad Juárez",
    country: "Mexiko",
    countryIds: ["484"],
    lat: 31.69,
    lon: -106.42,
    severity: 3,
    summary:
      "Grenzstadt gegenüber von El Paso. Um 2010 galt sie als Stadt mit der höchsten Mordrate der Welt, als Kartelle um den Schmuggelweg in die USA kämpften. Seit den 1990er Jahren steht sie auch für Hunderte ermordete Frauen, viele davon Fabrikarbeiterinnen.",
    dangers: [
      {
        type: "kriminalitaet",
        label: "Kartellgewalt",
        detail: "Allein 2010 rund 3.000 Morde; die Zahl ist gesunken, bleibt aber hoch.",
        level: 3,
      },
      {
        type: "kriminalitaet",
        label: "Frauenmorde",
        detail: "Die „Toten Frauen von Juárez“ wurden zum Inbegriff des Femizids in Mexiko.",
        level: 2,
      },
    ],
    productIds: ["kokain", "fentanyl"],
    sourceIds: ["wp-ciudad-juarez", "inegi"],
  },
  {
    id: "port-moresby",
    name: "Port Moresby",
    country: "Papua-Neuguinea",
    countryIds: ["598"],
    lat: -9.44,
    lon: 147.18,
    severity: 3,
    summary:
      "Die Hauptstadt Papua-Neuguineas gehört zu den unsichersten Städten im Pazifik. Banden („Raskols“) überfallen Autos und Häuser; im Hochland eskalieren Stammesfehden mit modernen Waffen.",
    dangers: [
      {
        type: "kriminalitaet",
        label: "Bewaffnete Überfälle",
        detail: "Raub, Carjacking und Einbrüche, auch am Tag; Ausländer werden gezielt überfallen.",
        level: 2,
      },
      {
        type: "krieg",
        label: "Stammeskämpfe im Hochland",
        detail: "In Enga starben 2024 bei einem einzigen Hinterhalt Dutzende Menschen.",
        level: 2,
      },
      {
        type: "krankheit",
        label: "Tuberkulose und Malaria",
        detail: "Hohe Raten, auch resistente Tuberkulose.",
        level: 1,
      },
    ],
    sourceIds: ["wp-port-moresby", "aa-reise"],
  },
  {
    id: "norilsk",
    name: "Norilsk",
    country: "Russland",
    countryIds: ["643"],
    lat: 69.35,
    lon: 88.2,
    severity: 3,
    summary:
      "Nördlichste Großstadt der Welt, gebaut von Gulag-Häftlingen über einem der reichsten Erzlager der Erde. Die Hütten stoßen Schwefeldioxid und Schwermetalle aus; rund um die Stadt ist die Tundra auf Dutzenden Kilometern abgestorben. 2020 liefen aus einem geborstenen Tank rund 21.000 Tonnen Diesel in die Flüsse.",
    dangers: [
      {
        type: "chemie",
        label: "Schwefeldioxid und Schwermetalle",
        detail: "Jahrzehntelang eine der größten Schwefeldioxidquellen der Welt; Atemwegserkrankungen und Krebs häufen sich.",
        level: 3,
      },
      {
        type: "natur",
        label: "Polarnacht und Kälte",
        detail: "Zwei Monate ohne Sonne, Winter bis unter −50 °C und Schneestürme.",
        level: 2,
      },
      {
        type: "bergbau",
        label: "Gruben und Hütten",
        detail: "Tödliche Unfälle in Minen und Werken, 2021 etwa beim Einsturz eines Werksdachs.",
        level: 1,
      },
    ],
    sourceIds: ["wp-norilsk", "pureearth"],
  },
  {
    id: "kabwe",
    name: "Kabwe",
    country: "Sambia",
    countryIds: ["894"],
    lat: -14.45,
    lon: 28.45,
    severity: 3,
    summary:
      "Die Mine Broken Hill förderte fast hundert Jahre Blei und Zink und schloss 1994. Ihre Halden liegen mitten in der Stadt; viele Kinder in den angrenzenden Vierteln haben Bleiwerte, die als lebensgefährlich gelten.",
    dangers: [
      {
        type: "chemie",
        label: "Bleistaub",
        detail: "Wind trägt Staub von den Halden in Häuser und Schulen; Blei schädigt Gehirn und Nieren der Kinder dauerhaft.",
        level: 3,
      },
      {
        type: "bergbau",
        label: "Schürfen in Altlasten",
        detail: "Menschen graben in den Halden nach Bleierz und wirbeln dabei neuen Staub auf.",
        level: 2,
      },
    ],
    sourceIds: ["wp-kabwe", "pureearth", "who-lead"],
  },
  {
    id: "la-oroya",
    name: "La Oroya",
    country: "Peru",
    countryIds: ["604"],
    lat: -11.52,
    lon: -75.9,
    severity: 2,
    summary:
      "Hüttenstadt auf 3.700 Metern in den Anden. Untersuchungen fanden bei fast allen Kindern erhöhte Bleiwerte. Die Hütte stand ab 2009 jahrelang still; inzwischen versuchen die Beschäftigten, sie wieder in Betrieb zu nehmen.",
    dangers: [
      {
        type: "chemie",
        label: "Blei, Arsen, Cadmium",
        detail: "Abgase der Hütte lagerten sich jahrzehntelang in Böden und Häusern ab.",
        level: 3,
      },
    ],
    sourceIds: ["wp-la-oroya", "pureearth"],
  },
  {
    id: "dserschinsk",
    name: "Dserschinsk",
    country: "Russland",
    countryIds: ["643"],
    lat: 56.24,
    lon: 43.46,
    severity: 2,
    summary:
      "Zentrum der sowjetischen Chemieindustrie, in dem auch Kampfstoffe wie Lewisit und Senfgas hergestellt wurden. Hunderttausende Tonnen Chemieabfälle liegen in Gruben und Schlammseen; ein Schlammsee voller Abfälle hieß „Weißes Meer“.",
    dangers: [
      {
        type: "chemie",
        label: "Chemische Altlasten",
        detail: "Dioxine, Phenole und Reste von Kampfstoffen im Grundwasser; die Lebenserwartung lag zeitweise weit unter dem Landesdurchschnitt.",
        level: 3,
      },
    ],
    sourceIds: ["wp-dzerzhinsk", "pureearth"],
  },
  {
    id: "agbogbloshie",
    name: "Agbogbloshie",
    country: "Ghana",
    countryIds: ["288"],
    lat: 5.55,
    lon: -0.22,
    severity: 2,
    summary:
      "Schrottplatz am Rand von Accra, auf dem Jugendliche Kabel und Altgeräte verbrannten, um Kupfer zu gewinnen. 2021 räumten die Behörden den Platz; das Recycling ist in andere Viertel gewandert.",
    dangers: [
      {
        type: "chemie",
        label: "Giftiger Rauch",
        detail: "Verbrennen von Kabelisolierung setzt Dioxine, Blei und Cadmium frei; Böden und Eier aus der Umgebung waren stark belastet.",
        level: 2,
      },
    ],
    sourceIds: ["wp-agbogbloshie", "pureearth"],
  },
  {
    id: "citarum",
    name: "Citarum",
    country: "Indonesien",
    countryIds: ["360"],
    lat: -6.98,
    lon: 107.62,
    severity: 2,
    summary:
      "Der Fluss in Westjava versorgt Millionen Menschen mit Wasser und gilt zugleich als einer der schmutzigsten der Welt. Hunderte Textilfabriken leiten Abwasser mit Farbstoffen und Schwermetallen ein, dazu kommen Müll und Abwasser der Städte.",
    dangers: [
      {
        type: "chemie",
        label: "Industrieabwasser",
        detail: "Blei, Quecksilber, Chrom und Farbstoffe im Wasser, mit dem Felder bewässert werden.",
        level: 2,
      },
      {
        type: "krankheit",
        label: "Durchfall und Hautkrankheiten",
        detail: "Wer das Wasser nutzt, erkrankt häufiger.",
        level: 1,
      },
    ],
    sourceIds: ["wp-citarum", "pureearth"],
  },
]
