import { H201, P_EXPL } from "./products-sprengstoffe"
import type { GhsStatement, Hazards } from "./types"

/**
 * Sprengstoffe einzeln: Typ, Stoffklasse, typische Nutzung, Herstellung, Einsatzregionen,
 * bekannte Unglücke und Anschläge sowie die GHS-Einstufung.
 *
 * Bewusst NICHT enthalten: Mengenverhältnisse, Herstellung, Beschaffung, Zündung.
 * Zusammensetzungen nur so weit, wie sie im Namen oder in jedem Lexikon stehen.
 *
 * Gefahrenhinweise: Reinstoffe nach CLP Anhang VI (harmonisiert) oder, wo es keine
 * harmonisierte Einstufung gibt, nach der Mehrheit der ECHA-Meldungen (Anteil in `basis`).
 * Gemische und Erzeugnisse nach der Unterklasse aus der Gefahrgutprüfung.
 */

export type ExplosiveUse = "militaer" | "zivil" | "pyrotechnik" | "improvisiert"
export type ExplosiveRole = "initial" | "brisant" | "treibmittel" | "pyrotechnisch"
export type ExplosiveStatus = "verbreitet" | "nische" | "historisch" | "illegal"

export const USE_LABEL: Record<ExplosiveUse, string> = {
  militaer: "Militär",
  zivil: "Zivil (Bergbau, Bau)",
  pyrotechnik: "Pyrotechnik & Alltag",
  improvisiert: "Improvisiert (Anschläge)",
}

export const ROLE_META: Record<ExplosiveRole, { label: string; description: string }> = {
  initial: {
    label: "Initialsprengstoff",
    description: "Sehr empfindlich; zündet in Sprengkapseln und Zündhütchen die Hauptladung",
  },
  brisant: {
    label: "Brisanter Sprengstoff",
    description: "Hauptladung; detoniert erst durch einen Initialimpuls, dann mit großer Zerstörungskraft",
  },
  treibmittel: {
    label: "Treibmittel",
    description: "Brennt schnell ab statt zu detonieren; treibt Geschosse und Raketen an",
  },
  pyrotechnisch: {
    label: "Pyrotechnischer Satz",
    description: "Erzeugt Knall, Licht, Rauch oder Gas, etwa in Feuerwerk und Airbags",
  },
}

export const STATUS_LABEL: Record<ExplosiveStatus, string> = {
  verbreitet: "weit verbreitet",
  nische: "Spezialanwendung",
  historisch: "historisch",
  illegal: "keine legale Nutzung",
}

export interface Explosive {
  id: string
  name: string
  aliases?: string[]
  uses: ExplosiveUse[]
  role: ExplosiveRole
  /** Stoffklasse, z. B. „Nitroaromat“ oder „Gemisch“ */
  chemClass: string
  status: ExplosiveStatus
  /** Erfunden bzw. eingeführt */
  since: string
  summary: string
  /** Typische Nutzung */
  applications: string[]
  /** Wo hergestellt */
  producers: string
  /** Wo vor allem eingesetzt */
  regions: string
  /** Unglücke, Anschläge, Vergiftungen */
  incidents?: string[]
  /** UN-Gefahrgutklasse, z. B. „1.1D“ */
  unClass?: string
  hazards?: Hazards
  /** Warum es keine CLP-Einstufung gibt */
  hazardNote?: string
  productIds: string[]
  sourceIds: string[]
}

const h = (code: string, text: string): GhsStatement => ({ code, text })
const H271 = h("H271", "Kann Brand oder Explosion verursachen; starkes Oxidationsmittel.")
const H300 = h("H300", "Lebensgefahr bei Verschlucken.")
const H301 = h("H301", "Giftig bei Verschlucken.")
const H302 = h("H302", "Gesundheitsschädlich bei Verschlucken.")
const H310 = h("H310", "Lebensgefahr bei Hautkontakt.")
const H311 = h("H311", "Giftig bei Hautkontakt.")
const H330 = h("H330", "Lebensgefahr bei Einatmen.")
const H331 = h("H331", "Giftig bei Einatmen.")
const H332 = h("H332", "Gesundheitsschädlich bei Einatmen.")
const H360Df = h("H360Df", "Kann das Kind im Mutterleib schädigen. Kann vermutlich die Fruchtbarkeit beeinträchtigen.")
const H370 = h("H370", "Schädigt die Organe.")
const H373 = h("H373", "Kann die Organe schädigen bei längerer oder wiederholter Exposition.")
const H400 = h("H400", "Sehr giftig für Wasserorganismen.")
const H410 = h("H410", "Sehr giftig für Wasserorganismen mit langfristiger Wirkung.")
const H411 = h("H411", "Giftig für Wasserorganismen, mit langfristiger Wirkung.")

const P = {
  ...P_EXPL,
  p201: h("P201", "Vor Gebrauch besondere Anweisungen einholen."),
  p220: h("P220", "Von Kleidung und anderen brennbaren Materialien fernhalten."),
  p230: h("P230", "Feucht halten mit Wasser."),
  p260v: h("P260", "Dampf nicht einatmen."),
  p262: h("P262", "Nicht in die Augen, auf die Haut oder auf die Kleidung gelangen lassen."),
  p264: h("P264", "Nach Gebrauch Hände gründlich waschen."),
  p270: h("P270", "Bei Gebrauch nicht essen, trinken oder rauchen."),
  p283: h("P283", "Schwer entflammbare oder flammhemmende Kleidung tragen."),
  p284: h("P284", "Bei unzureichender Belüftung Atemschutz tragen."),
  p302_352: h("P302+P352", "BEI BERÜHRUNG MIT DER HAUT: Mit viel Wasser waschen."),
  p304_340: h(
    "P304+P340",
    "BEI EINATMEN: Die Person an die frische Luft bringen und für ungehinderte Atmung sorgen."
  ),
  p308_311: h("P308+P311", "BEI Exposition oder falls betroffen: GIFTINFORMATIONSZENTRUM oder Arzt anrufen."),
  p308_313: h("P308+P313", "BEI Exposition oder falls betroffen: Ärztlichen Rat einholen/ärztliche Hilfe hinzuziehen."),
  p310: h("P310", "Sofort GIFTINFORMATIONSZENTRUM oder Arzt anrufen."),
  p361_364: h("P361+P364", "Alle kontaminierten Kleidungsstücke sofort ausziehen und vor erneutem Tragen waschen."),
  p371_380_375: h(
    "P371+P380+P375",
    "Bei Großbrand und großen Mengen: Umgebung räumen. Wegen Explosionsgefahr Brand aus der Entfernung bekämpfen."
  ),
  p391: h("P391", "Verschüttete Mengen aufnehmen."),
}

/** P-Sätze, die für jeden Explosivstoff der Unterklasse 1.1 gelten. */
const P_BASE = [P.p210, P.p250, P.p280, P.p370_372_380_373, P.p401, P.p501]

/** Gemisch oder Erzeugnis der Unterklasse 1.1D: nur die Explosionsgefahr. */
function mixture11D(basis: string): Hazards {
  return {
    signalWord: "Gefahr",
    pictograms: ["GHS01"],
    h: [H201],
    p: [P.p210, P.p234, P.p240, P.p250, P.p280, P.p370_372_380_373, P.p401, P.p501],
    basis,
    sourceIds: ["bam", "echa-cl"],
  }
}

export const EXPLOSIVES: Explosive[] = [
  // ───────────── Militär: brisante Sprengstoffe ─────────────
  {
    id: "tnt",
    name: "TNT",
    aliases: ["2,4,6-Trinitrotoluol", "Trotyl"],
    uses: ["militaer"],
    role: "brisant",
    chemClass: "Nitroaromat",
    status: "verbreitet",
    since: "1863 erstmals hergestellt (Julius Wilbrand); ab 1902 in deutschen Granaten",
    summary:
      "Der Standardsprengstoff des 20. Jahrhunderts. TNT lässt sich schmelzen und in Granaten gießen, ohne zu detonieren; darum ist es bis heute Grundstoff vieler Mischungen. Die Sprengkraft von Atombomben wird in „Tonnen TNT“ angegeben.",
    applications: [
      "Artilleriegranaten und Mörser",
      "Fliegerbomben und Seeminen",
      "Panzerminen",
      "Grundstoff von Mischungen (Composition B, Tritonal, früher Amatol)",
    ],
    producers:
      "Nitro-Chem in Bydgoszcz (Polen) ist der einzige große TNT-Hersteller in NATO-Europa; dazu Russland, China, Indien, Türkei und Südkorea. Die USA stellen seit 1986 kein TNT mehr her und planen wieder eine eigene Produktion.",
    regions:
      "Ukraine und Russland verschießen Millionen Granaten pro Jahr; in Nord- und Ostsee rosten rund 1,6 Mio. Tonnen Weltkriegsmunition.",
    incidents: [
      "Halifax 1917: Der Munitionsfrachter Mont-Blanc explodierte im Hafen; rund 2.000 Tote.",
      "„Canary Girls“: Im Ersten Weltkrieg färbte TNT die Haut britischer Munitionsarbeiterinnen gelb; Hunderte starben an Vergiftung.",
    ],
    unClass: "1.1D",
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS01", "GHS06", "GHS08", "GHS09"],
      h: [H201, H301, H311, H331, H373, H411],
      p: [P.p210, P.p250, P.p260, P.p273, P.p280, P.p301_310, P.p370_372_380_373, P.p401, P.p501],
      basis: "Harmonisierte Einstufung nach CLP-Verordnung, Anhang VI",
      sourceIds: ["echa-cl", "pubchem", "gestis"],
    },
    productIds: ["militaersprengstoff"],
    sourceIds: ["small-arms-survey", "aoav"],
  },
  {
    id: "hexogen",
    name: "Hexogen",
    aliases: ["RDX", "Cyclotrimethylentrinitramin", "T4"],
    uses: ["militaer"],
    role: "brisant",
    chemClass: "Nitramin",
    status: "verbreitet",
    since: "1899 patentiert (Georg Friedrich Henning); im Zweiten Weltkrieg in großem Maßstab",
    summary:
      "Stärker als TNT und der wichtigste militärische Sprengstoff der Gegenwart. Hexogen steckt in Granaten, Gefechtsköpfen und in fast allen Plastiksprengstoffen.",
    applications: [
      "Granatenfüllung (Composition B)",
      "Plastiksprengstoff (C-4, Semtex)",
      "Gefechtsköpfe von Raketen und Torpedos",
      "Verstärkerladungen; Perforationsladungen für Öl- und Gasbohrungen",
    ],
    producers:
      "BAE Systems Holston (Tennessee, USA), Chemring Nobel (Norwegen), Eurenco (Frankreich), außerdem Russland, China, Indien, Pakistan.",
    regions: "In nahezu jeder modernen Munition, in allen heutigen Kriegen.",
    incidents: [
      "Moskau und Wolgodonsk 1999: Bei Anschlägen auf Wohnhäuser mit Hexogen starben fast 300 Menschen.",
      "Soldaten im Vietnamkrieg aßen C-4, um sich krank zu melden; Hexogen löst Krampfanfälle aus.",
    ],
    unClass: "1.1D (phlegmatisiert)",
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS01", "GHS06", "GHS08"],
      h: [H201, H301, H370],
      p: [P.p210, P.p250, P.p260, P.p264, P.p270, P.p280, P.p301_310, P.p308_311, P.p370_372_380_373, P.p401, P.p501],
      basis:
        "Keine harmonisierte Einstufung. Mehrheit der ECHA-Meldungen: H201 (97 %), H301 (100 %), H370 (57 %); einzelne Hersteller melden zusätzlich H311, H331 und H372",
      sourceIds: ["echa-cl", "pubchem"],
    },
    productIds: ["militaersprengstoff"],
    sourceIds: ["small-arms-survey", "aoav"],
  },
  {
    id: "oktogen",
    name: "Oktogen",
    aliases: ["HMX", "High Melting Explosive"],
    uses: ["militaer", "zivil"],
    role: "brisant",
    chemClass: "Nitramin",
    status: "nische",
    since: "1930 als Nebenprodukt der Hexogenherstellung entdeckt",
    summary:
      "Dichter und hitzebeständiger als Hexogen, aber teuer. Oktogen wird dort verwendet, wo es auf jedes Gramm Leistung ankommt: in Hohlladungen, Raketentreibstoffen und den Zündladungen von Atomwaffen.",
    applications: [
      "Hohlladungen gegen Panzer",
      "Feststoffraketen",
      "Sprengladungen, die in Atomwaffen die Kernreaktion auslösen",
      "Perforationsladungen in tiefen, heißen Öl- und Gasbohrungen",
    ],
    producers: "BAE Systems Holston (USA), Chemring Nobel (Norwegen), Eurenco (Frankreich), Russland, China, Indien.",
    regions: "Rüstungsindustrie der großen Militärmächte; Öl- und Gasförderung weltweit.",
    unClass: "1.1D (phlegmatisiert)",
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS01", "GHS06"],
      h: [H201, H311],
      p: [...P_BASE.slice(0, 2), P.p280, P.p302_352, P.p361_364, P.p370_372_380_373, P.p401, P.p501],
      basis:
        "Keine harmonisierte Einstufung. Mehrheit der ECHA-Meldungen: H201 (78 %), H311 (51 %); einzelne Hersteller melden H204 und H302",
      sourceIds: ["echa-cl", "pubchem"],
    },
    productIds: ["militaersprengstoff"],
    sourceIds: ["small-arms-survey"],
  },
  {
    id: "nitropenta",
    name: "Nitropenta",
    aliases: ["PETN", "Pentaerythrittetranitrat"],
    uses: ["militaer", "zivil"],
    role: "brisant",
    chemClass: "Salpetersäureester (Nitratester)",
    status: "verbreitet",
    since: "1894 erstmals hergestellt; im Ersten Weltkrieg eingeführt",
    summary:
      "Einer der stärksten gebräuchlichen Sprengstoffe, zugleich ein Herzmedikament: Als Pentaerithrityltetranitrat wird es in Tablettenform gegen Angina pectoris verschrieben.",
    applications: [
      "Sprengschnur im Bergbau und Steinbruch",
      "Sprengkapseln und Zünder",
      "Bestandteil von Semtex",
      "Medikament gegen Angina pectoris (in winziger Dosis, nicht explosiv)",
    ],
    producers: "Hersteller in Europa, Nordamerika, Russland, China und Indien; meist als Teil von Sprengschnur und Zündmitteln.",
    regions: "Bergbau weltweit; Militär.",
    incidents: [
      "Schuhbomber 2001 (Flug Paris–Miami), Unterhosenbomber 2009 (Detroit) und Paketbomben aus dem Jemen 2010: Alle Anschläge mit PETN scheiterten.",
    ],
    unClass: "1.1D",
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS01"],
      h: [H201],
      p: [P.p210, P.p230, P.p240, P.p250, P.p280, P.p370_372_380_373, P.p401, P.p501],
      basis:
        "Harmonisierte Einstufung nach CLP Anhang VI für phlegmatisiertes PETN (über 20 % Phlegmatisierungsmittel); trockenes PETN ist als instabil explosiv (H200) eingestuft",
      sourceIds: ["echa-cl", "pubchem"],
    },
    productIds: ["militaersprengstoff", "industriesprengstoff"],
    sourceIds: ["bam", "usgs-explosives"],
  },
  {
    id: "comp-b",
    name: "Composition B",
    aliases: ["Comp B", "Hexotol", "Cyclotol"],
    uses: ["militaer"],
    role: "brisant",
    chemClass: "Gemisch (Hexogen und TNT)",
    status: "verbreitet",
    since: "Zweiter Weltkrieg",
    summary:
      "Gießbares Gemisch aus Hexogen und TNT. Es verbindet die Kraft des Hexogens mit der einfachen Verarbeitung des TNT und füllt bis heute viele Granaten.",
    applications: ["Artilleriegranaten", "Mörsergranaten", "Gefechtsköpfe", "Panzerminen"],
    producers: "In allen Ländern, die Granaten befüllen: USA, Polen, Südkorea, Türkei, Indien, Pakistan u. a.",
    regions: "Artilleriekriege, vor allem in der Ukraine.",
    unClass: "1.1D",
    hazards: mixture11D(
      "Gemisch der Unterklasse 1.1D nach Gefahrgutprüfung. Die Giftigkeit der Bestandteile (TNT, Hexogen) siehe dort"
    ),
    productIds: ["militaersprengstoff"],
    sourceIds: ["small-arms-survey", "aoav"],
  },
  {
    id: "c4",
    name: "C-4",
    aliases: ["Composition C-4", "Plastiksprengstoff"],
    uses: ["militaer"],
    role: "brisant",
    chemClass: "Gemisch (Hexogen mit Weichmacher und Bindemittel)",
    status: "verbreitet",
    since: "1950er-Jahre (USA)",
    summary:
      "Knetbarer Sprengstoff auf Hexogenbasis, der sich in jede Form drücken lässt und ohne Zünder selbst beim Beschuss kaum reagiert. Seit dem Montrealer Übereinkommen von 1991 müssen Plastiksprengstoffe einen Markierungsstoff enthalten, damit Spürgeräte sie finden.",
    applications: [
      "Sprengladungen von Pionieren und Spezialkräften",
      "Kampfmittelräumung",
      "Sprengung von Brücken und Hindernissen",
    ],
    producers: "USA; vergleichbare Plastiksprengstoffe in vielen Ländern (z. B. PE4 in Großbritannien).",
    regions: "Armeen weltweit.",
    unClass: "1.1D",
    hazards: mixture11D(
      "Gemisch der Unterklasse 1.1D nach Gefahrgutprüfung. Die Giftigkeit des Hexogens siehe dort"
    ),
    productIds: ["militaersprengstoff"],
    sourceIds: ["small-arms-survey"],
  },
  {
    id: "semtex",
    name: "Semtex",
    aliases: ["Semtex 1A", "Semtex H"],
    uses: ["militaer", "zivil"],
    role: "brisant",
    chemClass: "Gemisch (Nitropenta und Hexogen mit Weichmacher)",
    status: "verbreitet",
    since: "1960er-Jahre, Explosia in Pardubice (damals Tschechoslowakei)",
    summary:
      "Der bekannteste Plastiksprengstoff, benannt nach dem Dorf Semtín. In den 1970er- und 1980er-Jahren gingen Hunderte Tonnen nach Libyen; von dort gelangte Semtex an die IRA und andere Gruppen. Seit 1991 wird es markiert.",
    applications: ["Militärische Sprengladungen", "Abbruch und Sprengarbeiten unter Wasser"],
    producers: "Explosia a.s., Pardubice (Tschechien).",
    regions: "Export an Armeen; in der Vergangenheit weit verbreitet bei Terrorgruppen.",
    incidents: ["Lockerbie 1988: Eine Bombe mit Semtex zerstörte den Pan-Am-Flug 103; 270 Tote."],
    unClass: "1.1D",
    hazards: mixture11D(
      "Gemisch der Unterklasse 1.1D nach Gefahrgutprüfung. Die Giftigkeit der Bestandteile (Nitropenta, Hexogen) siehe dort"
    ),
    productIds: ["militaersprengstoff"],
    sourceIds: ["small-arms-survey", "gti"],
  },
  {
    id: "tritonal",
    name: "Tritonal und aluminisierte Sprengstoffe",
    aliases: ["Tritonal", "Torpex", "H6", "PBXN-109"],
    uses: ["militaer"],
    role: "brisant",
    chemClass: "Gemisch (TNT oder Hexogen mit Aluminiumpulver)",
    status: "verbreitet",
    since: "Zweiter Weltkrieg (Torpex in Torpedos)",
    summary:
      "Aluminiumpulver verlängert die Explosion und verstärkt die Druckwelle. Diese Mischungen füllen schwere Fliegerbomben, Torpedos und Seeminen.",
    applications: ["Fliegerbomben der Mk-80-Reihe (250 bis 900 kg)", "Torpedos und Seeminen", "Wasserbomben"],
    producers: "USA, europäische Rüstungsfirmen, Israel, Russland, China.",
    regions:
      "Luftkriege: Gaza (ab 2023 setzte Israel in großer Zahl 900-kg-Bomben ein), Jemen, Syrien, Ukraine.",
    unClass: "1.1D",
    hazards: mixture11D(
      "Gemisch der Unterklasse 1.1D nach Gefahrgutprüfung. Die Giftigkeit des TNT siehe dort"
    ),
    productIds: ["militaersprengstoff"],
    sourceIds: ["aoav", "small-arms-survey"],
  },
  {
    id: "imx",
    name: "Unempfindliche Sprengstoffe",
    aliases: ["IMX-101", "IMX-104", "PBX (kunststoffgebunden)"],
    uses: ["militaer"],
    role: "brisant",
    chemClass: "Gemische neuer Stoffe (z. B. DNAN, NTO) oder kunststoffgebundene Sprengstoffe",
    status: "nische",
    since: "Ab den 1980er-Jahren entwickelt, seit den 2010er-Jahren in Serie",
    summary:
      "Sie sollen bei Feuer, Beschuss oder Sturz nicht detonieren und so Unglücke in Munitionslagern, auf Schiffen und in Fahrzeugen verhindern. Teurer als TNT, darum nur langsam verbreitet.",
    applications: ["Neuere Artilleriegranaten der USA und Europas", "Bomben und Raketen der Marine"],
    producers: "BAE Systems Holston (USA), Eurenco, Chemring Nobel, Rheinmetall.",
    regions: "NATO-Armeen.",
    incidents: [
      "USS Forrestal 1967: Im Feuer auf dem Flugzeugträger explodierten Bomben; 134 Tote. Das Unglück war ein Anstoß für unempfindliche Munition.",
    ],
    hazardNote: "Unterschiedliche Rezepturen; eingestuft wird die fertige Munition als Gefahrgut der Klasse 1.",
    productIds: ["militaersprengstoff"],
    sourceIds: ["small-arms-survey"],
  },
  {
    id: "thermobarisch",
    name: "Thermobarische Sprengstoffe",
    aliases: ["Aerosolbombe", "Vakuumbombe"],
    uses: ["militaer"],
    role: "brisant",
    chemClass: "Gemisch mit hohem Brennstoffanteil, nutzt den Luftsauerstoff",
    status: "nische",
    since: "1960er-Jahre (Brennstoff-Luft-Bomben im Vietnamkrieg)",
    summary:
      "Statt einer kurzen Detonation erzeugen sie einen Feuerball und eine lang anhaltende Druckwelle, die in Gebäude, Bunker und Höhlen dringt. Wer nicht verbrennt, stirbt oft an zerrissenen Lungen.",
    applications: ["Raketenwerfer TOS-1A (Russland)", "Raketen für Panzerfäuste", "Bunkerbrechende Bomben"],
    producers: "Russland, USA, China und andere.",
    regions: "Tschetschenien, Afghanistan, Syrien, Ukraine.",
    hazardNote: "Nur als Munition eingestuft (Gefahrgutklasse 1).",
    productIds: ["militaersprengstoff"],
    sourceIds: ["aoav"],
  },
  {
    id: "pikrinsaeure",
    name: "Pikrinsäure",
    aliases: ["2,4,6-Trinitrophenol", "Lyddit", "Melinit", "Shimose"],
    uses: ["militaer"],
    role: "brisant",
    chemClass: "Nitroaromat",
    status: "historisch",
    since: "Ab 1885 in Granaten (Frankreich: Melinit), bis zum Ersten Weltkrieg verbreitet",
    summary:
      "Der erste brisante Sprengstoff in Granaten, später durch TNT ersetzt, weil er mit Metallen empfindliche Salze bildet. Heute ein Fall für den Kampfmittelräumdienst: Vergessene Flaschen in Schullaboren und Apotheken werden ausgetrocknet gefährlich.",
    applications: ["Früher: Granaten und Minen", "Heute: Laborreagenz, früher Mittel gegen Verbrennungen"],
    producers: "Heute nur noch in kleinen Mengen als Chemikalie.",
    regions: "Altbestände in Laboren; Munition aus dem Ersten Weltkrieg in Frankreich und Belgien.",
    incidents: [
      "Halifax 1917: Ein großer Teil der Ladung der Mont-Blanc war Pikrinsäure.",
    ],
    unClass: "1.1D (trocken)",
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS01", "GHS06"],
      h: [H201, H301, H311, H331],
      p: [P.p210, P.p230, P.p250, P.p280, P.p301_310, P.p302_352, P.p304_340, P.p370_372_380_373, P.p401, P.p501],
      basis: "Harmonisierte Einstufung nach CLP-Verordnung, Anhang VI",
      sourceIds: ["echa-cl", "pubchem", "gestis"],
    },
    productIds: ["militaersprengstoff"],
    sourceIds: ["bam"],
  },

  // ───────────── Initialsprengstoffe ─────────────
  {
    id: "bleiazid",
    name: "Bleiazid",
    aliases: ["Bleidiazid"],
    uses: ["militaer", "zivil"],
    role: "initial",
    chemClass: "Azid (Schwermetallsalz)",
    status: "verbreitet",
    since: "Anfang des 20. Jahrhunderts",
    summary:
      "Ein winziger Bruchteil eines Gramms in jeder Sprengkapsel löst die eigentliche Sprengladung aus. Weil es Blei enthält, wird nach Ersatzstoffen gesucht.",
    applications: ["Sprengkapseln für Bergbau und Steinbruch", "Zünder in Munition"],
    producers: "Hersteller von Zündmitteln weltweit (Orica, Dyno Nobel, Austin Powder, Solar Industries u. a.).",
    regions: "Überall, wo gesprengt wird.",
    unClass: "1.1A",
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS01", "GHS07", "GHS08", "GHS09"],
      h: [H201, H302, H332, H360Df, H373, H400, H410],
      p: [P.p201, P.p210, P.p250, P.p260, P.p273, P.p280, P.p308_313, P.p370_372_380_373, P.p391, P.p401, P.p501],
      basis:
        "Harmonisierte Einstufung nach CLP Anhang VI für phlegmatisiertes Bleiazid (mindestens 20 % Phlegmatisierungsmittel); trocken als instabil explosiv (H200) eingestuft",
      sourceIds: ["echa-cl", "pubchem"],
    },
    productIds: ["industriesprengstoff", "militaersprengstoff"],
    sourceIds: ["bam"],
  },
  {
    id: "bleistyphnat",
    name: "Bleistyphnat",
    aliases: ["Bleitrinitroresorcinat"],
    uses: ["militaer", "pyrotechnik"],
    role: "initial",
    chemClass: "Nitroaromat (Schwermetallsalz)",
    status: "verbreitet",
    since: "1920er-Jahre",
    summary:
      "Steckt im Zündhütchen fast jeder Patrone. Beim Schießen entsteht bleihaltiger Rauch; Schießstände sind eine bekannte Quelle für Bleibelastung.",
    applications: ["Zündhütchen in Gewehr- und Pistolenpatronen", "Anzünder für Treibladungen"],
    producers: "Munitionshersteller weltweit.",
    regions: "Militär, Polizei, Jagd und Sportschießen.",
    unClass: "1.1A",
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS01", "GHS07", "GHS08", "GHS09"],
      h: [H201, H302, H332, H360Df, H373, H400, H410],
      p: [P.p201, P.p210, P.p250, P.p260, P.p273, P.p280, P.p308_313, P.p370_372_380_373, P.p391, P.p401, P.p501],
      basis:
        "Harmonisierte Einstufung nach CLP Anhang VI für die phlegmatisierte Form; trocken als instabil explosiv (H200) eingestuft",
      sourceIds: ["echa-cl", "pubchem"],
    },
    productIds: ["militaersprengstoff"],
    sourceIds: ["bam"],
  },
  {
    id: "knallquecksilber",
    name: "Knallquecksilber",
    aliases: ["Quecksilberfulminat"],
    uses: ["militaer", "zivil"],
    role: "initial",
    chemClass: "Fulminat (Schwermetallsalz)",
    status: "historisch",
    since: "1800 entdeckt (Edward Howard); 1865 in Nobels Sprengkapsel",
    summary:
      "Mit der Sprengkapsel aus Knallquecksilber machte Alfred Nobel Nitroglycerin erst zündbar. Bis ins 20. Jahrhundert steckte es in Zündhütchen; heute ist es durch bleihaltige und bleifreie Stoffe ersetzt.",
    applications: ["Früher: Sprengkapseln und Zündhütchen"],
    producers: "Heute praktisch keine Produktion mehr.",
    regions: "Altmunition aus beiden Weltkriegen.",
    unClass: "1.1A",
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS01", "GHS06", "GHS08", "GHS09"],
      h: [H201, H301, H311, H331, H373, H400, H410],
      p: [P.p210, P.p250, P.p260, P.p273, P.p280, P.p301_310, P.p302_352, P.p370_372_380_373, P.p391, P.p401, P.p501],
      basis:
        "Harmonisierte Einstufung nach CLP Anhang VI für die phlegmatisierte Form (mindestens 20 % Phlegmatisierungsmittel); trocken als instabil explosiv (H200) eingestuft",
      sourceIds: ["echa-cl", "pubchem"],
    },
    productIds: ["industriesprengstoff"],
    sourceIds: ["bam", "unep-mercury"],
  },

  // ───────────── Treibmittel ─────────────
  {
    id: "nitrocellulose",
    name: "Nitrocellulose",
    aliases: ["Schießbaumwolle", "Cellulosenitrat", "rauchloses Pulver"],
    uses: ["militaer", "zivil"],
    role: "treibmittel",
    chemClass: "Salpetersäureester (Nitratester)",
    status: "verbreitet",
    since: "1846 (Christian Friedrich Schönbein, Basel); 1884 rauchloses Pulver",
    summary:
      "Grundstoff fast aller Treibladungspulver für Gewehre und Geschütze. Seit 2022 ist Nitrocellulose ein Engpass der europäischen Munitionsproduktion, weil der Rohstoff Baumwolle-Linters knapp ist. Früher bestand auch Kinofilm daraus.",
    applications: [
      "Treibladungspulver für Patronen und Artillerie",
      "Feststoffraketen",
      "Nitrolacke und Druckfarben (nicht explosive Qualitäten)",
      "Früher: Kinofilm, Zelluloid",
    ],
    producers: "Nitrochemie (Schweiz, Deutschland), Eurenco (Frankreich), USA, Russland, China, Indien.",
    regions: "Munitionsproduktion weltweit.",
    incidents: [
      "Glen Cinema, Paisley 1929: Rauch einer brennenden Nitrofilmrolle löste eine Panik aus; 71 Kinder starben.",
    ],
    unClass: "1.1D (trocken, hoher Stickstoffgehalt)",
    hazards: mixture11D(
      "Einstufung trockener Nitrocellulose mit hohem Stickstoffgehalt nach Gefahrgutprüfung (Unterklasse 1.1D). Angefeuchtet oder als Lackrohstoff gilt sie als entzündbarer Feststoff"
    ),
    productIds: ["militaersprengstoff"],
    sourceIds: ["bam", "small-arms-survey"],
  },
  {
    id: "nitroglycerin",
    name: "Nitroglycerin",
    aliases: ["Glyceroltrinitrat", "Sprengöl"],
    uses: ["militaer", "zivil"],
    role: "treibmittel",
    chemClass: "Salpetersäureester (Nitratester)",
    status: "verbreitet",
    since: "1847 (Ascanio Sobrero)",
    summary:
      "Flüssig, extrem stoßempfindlich und in reiner Form kaum zu beherrschen. Gebunden in Dynamit und in Treibladungspulvern wurde es nutzbar. In winzigen Mengen ist es bis heute das Notfallmittel bei Herzanfällen (Nitrospray).",
    applications: [
      "Zwei- und dreibasige Treibladungspulver",
      "Raketentreibstoff",
      "Früher: Dynamit",
      "Medikament gegen Angina pectoris (nicht explosiv)",
    ],
    producers: "Hersteller von Treibladungspulvern in Europa, USA, Russland, China, Indien.",
    regions: "Munitionsproduktion; Pharmazie weltweit.",
    incidents: [
      "Stockholm 1864: Nobels Nitroglycerinlabor explodierte; sein jüngerer Bruder Emil und vier weitere Menschen starben.",
      "Arbeiter in Sprengstofffabriken litten unter „Nitrokopfschmerz“; nach dem Wochenende kam es zu Herzanfällen, weil der Körper sich an den Stoff gewöhnt hatte.",
    ],
    unClass: "1.1D (desensibilisiert)",
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS01", "GHS06", "GHS08", "GHS09"],
      h: [H201, H300, H310, H330, H373, H411],
      p: [
        P.p210,
        P.p250,
        P.p260v,
        P.p262,
        P.p264,
        P.p270,
        P.p280,
        P.p284,
        P.p301_310,
        P.p302_352,
        P.p304_340,
        P.p370_372_380_373,
        P.p401,
        P.p501,
      ],
      basis:
        "Harmonisierte Einstufung nach CLP Anhang VI für desensibilisiertes Nitroglycerin (über 40 % Phlegmatisierungsmittel); reines Nitroglycerin ist als instabil explosiv (H200) eingestuft",
      sourceIds: ["echa-cl", "pubchem", "gestis"],
    },
    productIds: ["industriesprengstoff", "militaersprengstoff"],
    sourceIds: ["bam"],
  },
  {
    id: "ammoniumperchlorat",
    name: "Ammoniumperchlorat",
    aliases: ["AP"],
    uses: ["militaer", "zivil"],
    role: "treibmittel",
    chemClass: "Perchlorat (Oxidationsmittel)",
    status: "verbreitet",
    since: "Ab den 1940er-Jahren in Raketentreibstoffen",
    summary:
      "Das Oxidationsmittel in fast allen Feststoffraketen, von der Raketenartillerie bis zu den Boostern der Ariane. Perchlorat gelangt aus Testgeländen und Fabriken ins Trinkwasser und hemmt die Schilddrüse.",
    applications: [
      "Feststoffraketen (Militär und Raumfahrt)",
      "Raketenartillerie und Flugabwehrraketen",
      "Pyrotechnik in kleinen Mengen",
    ],
    producers: "USA (Utah), Frankreich, China, Indien, Russland, Iran.",
    regions: "Rüstungs- und Raumfahrtindustrie.",
    incidents: [
      "Henderson (Nevada) 1988: Die Ammoniumperchlorat-Fabrik von PEPCON explodierte; 2 Tote, über 300 Verletzte.",
      "Bandar Abbas 2025: Im Hafen Shahid Rajaee explodierte eine Ladung, die Berichten zufolge Natriumperchlorat für Raketentreibstoff enthielt; Dutzende Tote.",
    ],
    unClass: "1.1D (fein) oder 5.1 (grob)",
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS01", "GHS03"],
      h: [H201, H271],
      p: [P.p210, P.p220, P.p250, P.p280, P.p283, P.p370_372_380_373, P.p371_380_375, P.p401, P.p501],
      basis:
        "Harmonisierte Einstufung nach CLP Anhang VI für feinkörniges Ammoniumperchlorat (mindestens 80 % Partikel von 0–30 µm); grobes gilt nur als Oxidationsmittel",
      sourceIds: ["echa-cl", "pubchem"],
    },
    productIds: ["militaersprengstoff"],
    sourceIds: ["emars", "bam"],
  },

  // ───────────── Zivil ─────────────
  {
    id: "anfo",
    name: "ANFO",
    aliases: ["Ammoniumnitrat-Heizöl", "Sprengstoff Typ B"],
    uses: ["zivil"],
    role: "brisant",
    chemClass: "Gemisch (Ammoniumnitrat und Mineralöl)",
    status: "verbreitet",
    since: "1950er-Jahre",
    summary:
      "Der billigste Sprengstoff. Er wird meist erst an der Mine gemischt und lose in die Bohrlöcher gefüllt. Nässe macht ihn unbrauchbar, darum wird er zunehmend durch Emulsionen ersetzt.",
    applications: ["Tagebau (Kohle, Kupfer, Eisenerz, Gold)", "Steinbrüche", "Abraumsprengungen"],
    producers:
      "Orica (Australien), Dyno Nobel, Maxam (Spanien), Austin Powder (USA), Enaex (Chile), Solar Industries (Indien), Sasol (Südafrika), chinesische Hersteller.",
    regions: "Kohletagebau in den USA (Powder River Basin), Australien, Chile, Indonesien, Russland, Indien, China.",
    incidents: [
      "Anschläge mit Ammoniumnitrat-Gemischen (Oklahoma City 1995: 168 Tote) werden beim Produkt Ammoniumnitrat gezählt.",
    ],
    unClass: "1.1D",
    hazards: mixture11D("Gemisch der Unterklasse 1.1D nach Gefahrgutprüfung (Sprengstoff Typ B)"),
    productIds: ["industriesprengstoff", "ammoniumnitrat"],
    sourceIds: ["usgs-explosives", "bam"],
  },
  {
    id: "emulsion",
    name: "Emulsionssprengstoff",
    aliases: ["Emulsion", "Sprengstoff Typ E", "Slurry"],
    uses: ["zivil"],
    role: "brisant",
    chemClass: "Gemisch (Ammoniumnitratlösung in Öl)",
    status: "verbreitet",
    since: "1960er- und 1970er-Jahre",
    summary:
      "Heute der meistverwendete gewerbliche Sprengstoff. Die Grundmasse ist erst nach dem Sensibilisieren im Bohrloch sprengfähig; Pumpwagen füllen sie direkt an der Abbaustelle ein. Wasserfest und sicherer zu transportieren als ANFO.",
    applications: ["Tagebau und Untertagebergbau", "Tunnelbau", "Steinbrüche", "Seismik"],
    producers: "Dieselben Konzerne wie bei ANFO; die Grundmasse wird oft per Lkw über Hunderte Kilometer zu den Minen gefahren.",
    regions: "Bergbauländer weltweit.",
    incidents: [
      "Apiate (Ghana) 2022: Ein Lkw mit Sprengstoff für eine Goldmine kollidierte mit einem Motorrad und explodierte; 13 Tote, das Dorf wurde zerstört.",
    ],
    unClass: "1.1D (Patronen) oder 5.1 (Grundmasse)",
    hazards: mixture11D(
      "Patronierter Emulsionssprengstoff: Unterklasse 1.1D nach Gefahrgutprüfung. Die nicht sensibilisierte Grundmasse gilt nur als Oxidationsmittel"
    ),
    productIds: ["industriesprengstoff", "ammoniumnitrat"],
    sourceIds: ["usgs-explosives", "bam", "ilostat"],
  },
  {
    id: "dynamit",
    name: "Dynamit",
    aliases: ["Gelatinedynamit", "Gelignit", "Donarit"],
    uses: ["zivil"],
    role: "brisant",
    chemClass: "Gemisch auf Nitroglycerinbasis",
    status: "nische",
    since: "1867 (Alfred Nobel), 1875 Sprenggelatine",
    summary:
      "Nobels Erfindung machte Nitroglycerin transportfähig und finanzierte später den Nobelpreis. Heute ist Dynamit fast verschwunden: Emulsionen sind sicherer und billiger.",
    applications: ["Sprengungen unter Wasser und in nassem Gestein", "Kleine Steinbrüche", "Früher: Bergbau, Tunnelbau, Eisenbahnbau"],
    producers: "Nur noch wenige Werke weltweit.",
    regions: "Restanwendungen in Europa, Asien, Lateinamerika; illegal bei der Dynamitfischerei in Ostafrika und Südostasien.",
    incidents: ["Gestohlener Bergbausprengstoff wird für Dynamitfischerei in Tansania, Indonesien und den Philippinen genutzt."],
    unClass: "1.1D",
    hazards: mixture11D(
      "Gemisch der Unterklasse 1.1D nach Gefahrgutprüfung (Sprengstoff Typ A). Die Giftigkeit des Nitroglycerins siehe dort"
    ),
    productIds: ["industriesprengstoff"],
    sourceIds: ["usgs-explosives", "bam"],
  },

  // ───────────── Pyrotechnik und Alltag ─────────────
  {
    id: "schwarzpulver",
    name: "Schwarzpulver",
    aliases: ["Black Powder", "Sprengpulver"],
    uses: ["pyrotechnik", "zivil"],
    role: "treibmittel",
    chemClass: "Gemisch (Salpeter, Holzkohle, Schwefel)",
    status: "verbreitet",
    since: "9. Jahrhundert, China",
    summary:
      "Der älteste Sprengstoff der Menschheit. Er brennt schnell ab statt zu detonieren und spaltet Gestein, ohne es zu zertrümmern; darum wird er für Werksteine wie Granit noch genutzt.",
    applications: [
      "Treib- und Ausstoßladungen im Feuerwerk",
      "Böller und Salutschüsse",
      "Vorderlader und historische Kanonen",
      "Zündschnur; Gewinnung von Werkstein",
    ],
    producers: "China (Liuyang), Indien (Sivakasi), wenige Werke in Europa und den USA.",
    regions: "Feuerwerk weltweit, Brauchtum (Böllerschützen), Steinbrüche.",
    incidents: [
      "Delft 1654: Ein Pulvermagazin explodierte und zerstörte einen Teil der Stadt („Delfter Donnerschlag“); über 100 Tote, darunter der Maler Carel Fabritius.",
    ],
    unClass: "1.1D",
    hazards: mixture11D("Gemisch der Unterklasse 1.1D nach Gefahrgutprüfung"),
    productIds: ["feuerwerk"],
    sourceIds: ["bam"],
  },
  {
    id: "blitzknallsatz",
    name: "Blitzknallsatz",
    aliases: ["Knallsatz", "Flash Powder"],
    uses: ["pyrotechnik", "improvisiert"],
    role: "pyrotechnisch",
    chemClass: "Gemisch aus Oxidationsmittel und Metallpulver",
    status: "verbreitet",
    since: "Ende des 19. Jahrhunderts",
    summary:
      "Erzeugt den Knall in Böllern, Kanonenschlägen und Kugelbomben. Illegale Böller („Polenböller“, Kugelbomben) enthalten oft ein Vielfaches der in der EU erlaubten Menge und reißen Hände ab. Viele Tote an Silvester gehen auf sie zurück.",
    applications: ["Böller und Kanonenschläge", "Kugelbomben im Großfeuerwerk", "Bühnenpyrotechnik"],
    producers: "China (Liuyang), Indien; illegale Ware wird auf Märkten an der polnischen und tschechischen Grenze verkauft.",
    regions: "Silvester in Europa, Neujahr in den Philippinen, Feste in Lateinamerika und Indien.",
    incidents: [
      "Silvester 2024/25: In Deutschland starben mehrere Menschen durch nicht zugelassene Kugelbomben.",
    ],
    hazardNote:
      "Feuerwerkskörper tragen keine CLP-Kennzeichnung, sondern sind nach der EU-Pyrotechnik-Richtlinie in die Kategorien F1 bis F4 eingeteilt.",
    productIds: ["feuerwerk"],
    sourceIds: ["bam", "destatis"],
  },
  {
    id: "airbag",
    name: "Airbag-Gasgeneratoren",
    aliases: ["Treibsatz im Airbag", "Gurtstraffer"],
    uses: ["pyrotechnik"],
    role: "pyrotechnisch",
    chemClass: "Pyrotechnische Sätze (früher Natriumazid, heute meist Guanidinnitrat)",
    status: "verbreitet",
    since: "1980er-Jahre in Serienautos",
    summary:
      "In jedem Auto stecken kleine Sprengsätze, die im Crash in Millisekunden den Airbag füllen. Der Hersteller Takata verwendete Ammoniumnitrat, das mit Feuchtigkeit und Hitze zerfällt: Defekte Generatoren zerbersten und schleudern Metallsplitter in den Innenraum.",
    applications: ["Airbags", "Gurtstraffer", "Notabschaltungen von Batterien in Elektroautos"],
    producers: "Autozulieferer in Japan, den USA, Europa, China.",
    regions: "Jedes Auto weltweit.",
    incidents: [
      "Takata: Weltweit starben mindestens 30 Menschen durch Metallsplitter aus Airbags; über 100 Millionen Airbags wurden zurückgerufen, der größte Rückruf der Autogeschichte.",
    ],
    unClass: "9 (Airbag-Module) oder 1.4G",
    hazardNote: "Als Erzeugnis nach Gefahrgutrecht eingestuft, nicht nach CLP gekennzeichnet.",
    productIds: [],
    sourceIds: ["kba-rueckrufe"],
  },

  // ───────────── Improvisiert ─────────────
  {
    id: "tatp",
    name: "TATP",
    aliases: ["Acetonperoxid", "„Mutter des Satans“"],
    uses: ["improvisiert"],
    role: "initial",
    chemClass: "Organisches Peroxid",
    status: "illegal",
    since: "1895 beschrieben (Richard Wolffenstein)",
    summary:
      "Wird nirgends legal genutzt, weil es zu empfindlich und instabil ist. Terroristen verwenden es, weil es keinen Stickstoff enthält und von älteren Spürgeräten schlecht erkannt wurde. Viele Bombenbauer sind dabei selbst gestorben.",
    applications: ["Keine legale Nutzung"],
    producers: "Keine legale Herstellung.",
    regions: "Anschläge des IS in Europa.",
    incidents: [
      "Paris, November 2015: Sprengstoffwesten mit TATP bei den Anschlägen (130 Tote).",
      "Brüssel, März 2016: Anschläge auf Flughafen und Metro (32 Tote).",
      "Manchester, Mai 2017: Anschlag nach einem Konzert (22 Tote, viele davon Kinder).",
    ],
    hazardNote: "Keine Einstufung: Der Stoff wird weder hergestellt noch gehandelt.",
    productIds: [],
    sourceIds: ["gti", "aoav"],
  },
  {
    id: "ied",
    name: "Selbstgebaute Sprengsätze (IED)",
    aliases: ["Sprengfallen", "Düngerbomben", "Autobomben"],
    uses: ["improvisiert"],
    role: "brisant",
    chemClass: "Uneinheitlich: Düngemittel, ausgebaute Munition, gestohlener Bergbausprengstoff",
    status: "illegal",
    since: "Verbreitet seit den Kriegen in Irak und Afghanistan (ab 2003)",
    summary:
      "Die meisten Sprengfallen bestehen aus Kunstdünger auf Ammoniumnitrat- oder Chloratbasis oder aus Blindgängern und Munition aus geplünderten Lagern. Sie töten Soldaten und weit mehr Zivilisten. Afghanistan verbot deshalb 2010 Ammoniumnitrat-Dünger.",
    applications: ["Straßenbomben", "Autobomben", "Sprengfallen in Häusern"],
    producers: "Bewaffnete Gruppen; Material aus Landwirtschaft, Bergbau und Armeebeständen.",
    regions: "Afghanistan, Irak, Syrien, Somalia, Sahel (Mali, Burkina Faso, Niger), Nigeria, Pakistan, Kolumbien.",
    incidents: [
      "Mogadischu, Oktober 2017: Eine Lkw-Bombe von al-Shabaab tötete über 500 Menschen, einer der tödlichsten Anschläge der Geschichte.",
    ],
    hazardNote: "Keine Einstufung möglich: Zusammensetzung uneinheitlich.",
    productIds: ["ammoniumnitrat", "militaersprengstoff"],
    sourceIds: ["aoav", "gti", "landmine-monitor"],
  },
]

export const EXPLOSIVE_BY_ID = Object.fromEntries(EXPLOSIVES.map((e) => [e.id, e])) as Record<string, Explosive>
