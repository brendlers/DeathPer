import { MINING_PRODUCTS } from "./products-bergbau"
import { DRUG_PRODUCTS } from "./products-drogen"
import { MORE_PRODUCTS } from "./products-erweitert"
import { PESTICIDE_PRODUCTS } from "./products-pestizide"
import { EXPLOSIVE_PRODUCTS } from "./products-sprengstoffe"
import type { Product } from "./types"

/**
 * STARTDATEN – GROBE SCHÄTZWERTE.
 * Die Größenordnungen orientieren sich an den genannten Quellen, die einzelnen
 * Zahlen sind aber nicht Zeile für Zeile verifiziert. Vor einer Veröffentlichung
 * muss jeder Wert gegen die konkrete Quellenausgabe geprüft und das Jahr notiert werden.
 */
const BASE_PRODUCTS: Product[] = [
  {
    id: "diamant",
    name: "Diamant",
    category: "Rohstoffe",
    tags: ["Bergbau", "Edelstein", "Luxus", "Konfliktrohstoff", "Kleinbergbau"],
    summary:
      "Rohdiamanten stammen aus industriellen Kimberlit-Minen und aus Kleinbergbau in Flussablagerungen. Tote entstehen vor allem durch Einstürze im Kleinbergbau und durch Gewalt in Fördergebieten.",
    baseUnit: "kg",
    annualVolume: { low: 22_000, best: 23_000, high: 25_000 },
    volumeLabel: "Weltförderung Rohdiamanten (≈ 110–125 Mio. Karat)",
    volumeSourceIds: ["kp-stats", "usgs-mcs"],
    units: [
      { id: "ct", label: "Karat", factor: 0.0002, note: "1 Karat = 0,2 g" },
      { id: "ring", label: "Verlobungsring (0,5 ct)", factor: 0.0001 },
      { id: "g", label: "Gramm", factor: 0.001 },
      { id: "kg", label: "Kilogramm", factor: 1 },
    ],
    defaultUnitId: "ct",
    extraction: {
      label: "Erz und Abraum",
      tonnesPerBaseUnit: { low: 5_000, best: 500_000, high: 5_000_000 },
      sourceIds: ["usgs-mcs"],
    },
    deaths: [
      {
        id: "dia-asm",
        phase: "beschaffung",
        label: "Grubeneinstürze und Ertrinken im Kleinbergbau",
        cause: "arbeitsunfall",
        perYear: { low: 100, best: 300, high: 1_000 },
        region: "DR Kongo, Angola, Sierra Leone, Zentralafrikanische Republik",
        note: "Kaum systematisch erfasst; Einzelmeldungen aus Medien und NGO-Berichten.",
        sourceIds: ["delve", "global-witness"],
      },
      {
        id: "dia-industrial",
        phase: "beschaffung",
        label: "Unfälle im industriellen Bergbau",
        cause: "arbeitsunfall",
        perYear: { low: 5, best: 15, high: 40 },
        region: "Botswana, Russland, Kanada, Südafrika",
        sourceIds: ["ilostat"],
      },
      {
        id: "dia-violence",
        phase: "beschaffung",
        label: "Gewalt durch Sicherheitskräfte und bewaffnete Gruppen in Diamantenfeldern",
        cause: "gewalt",
        contributing: ["kriminalitaet"],
        perYear: { low: 10, best: 50, high: 300 },
        region: "Angola (Lunda), Simbabwe (Marange), Zentralafrikanische Republik",
        sourceIds: ["acled", "global-witness"],
      },
    ],
    confidence: "sehr-niedrig",
    notes: [
      "Der Erzgehalt schwankt je nach Lagerstätte um mehrere Größenordnungen, daher ist die Spanne für bewegtes Material sehr groß.",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    category: "Rohstoffe",
    tags: ["Bergbau", "Edelmetall", "Luxus", "Elektronik", "Konfliktrohstoff", "Kleinbergbau"],
    summary:
      "Rund ein Fünftel des Goldes stammt aus Kleinbergbau, oft illegal und mit Quecksilber. Dort entstehen die meisten Toten: durch Einstürze, Erdrutsche und Gewalt krimineller Gruppen.",
    baseUnit: "kg",
    annualVolume: { low: 3_000_000, best: 3_300_000, high: 3_600_000 },
    volumeLabel: "Weltweite Minenproduktion",
    volumeSourceIds: ["usgs-mcs", "wgc"],
    units: [
      { id: "g", label: "Gramm", factor: 0.001 },
      { id: "oz", label: "Feinunze", factor: 0.0311035, note: "1 oz = 31,1 g" },
      { id: "ring", label: "Ehering (≈ 5 g)", factor: 0.005 },
      { id: "phone", label: "Smartphone (≈ 0,03 g)", factor: 0.00003 },
      { id: "kg", label: "Kilogramm", factor: 1 },
    ],
    defaultUnitId: "g",
    extraction: {
      label: "Erz und Abraum",
      tonnesPerBaseUnit: { low: 200, best: 1_000, high: 5_000 },
      sourceIds: ["usgs-mcs"],
    },
    deaths: [
      {
        id: "gold-asm",
        phase: "beschaffung",
        label: "Einstürze, Erdrutsche und Ertrinken im Kleinbergbau",
        cause: "arbeitsunfall",
        perYear: { low: 1_000, best: 2_500, high: 6_000 },
        region: "Westafrika, Sahel, Sudan, Indonesien, Amazonasgebiet",
        sourceIds: ["delve", "ilostat"],
      },
      {
        id: "gold-crime",
        phase: "beschaffung",
        label: "Gewalt im illegalen Goldabbau (Banden, Guerillas, Kartelle)",
        cause: "kriminalitaet",
        perYear: { low: 200, best: 800, high: 3_000 },
        region: "Venezuela, Kolumbien, Peru, Brasilien, Sahel",
        sourceIds: ["insight-crime", "acled"],
      },
      {
        id: "gold-industrial",
        phase: "beschaffung",
        label: "Unfälle im industriellen Bergbau",
        cause: "arbeitsunfall",
        perYear: { low: 50, best: 150, high: 400 },
        region: "Südafrika, China, Russland, Australien",
        sourceIds: ["ilostat"],
      },
      {
        id: "gold-mercury",
        phase: "beschaffung",
        label: "Quecksilbervergiftung bei Bergleuten und Anwohnern",
        cause: "umwelt",
        perYear: null,
        note: "Gesundheitsschäden gut belegt, Todesfälle aber nicht seriös bezifferbar.",
        sourceIds: ["unep-mercury"],
      },
    ],
    confidence: "niedrig",
  },
  {
    id: "kobalt",
    name: "Kobalt",
    category: "Rohstoffe",
    tags: ["Bergbau", "Batterie", "Elektronik", "Kleinbergbau", "Konfliktrohstoff"],
    summary:
      "Rund drei Viertel des Kobalts stammen aus der DR Kongo, ein Teil davon aus handgegrabenen Schächten. Kobalt steckt in fast jedem Lithium-Ionen-Akku.",
    baseUnit: "kg",
    annualVolume: { low: 220_000_000, best: 250_000_000, high: 290_000_000 },
    volumeLabel: "Weltweite Minenproduktion",
    volumeSourceIds: ["usgs-mcs", "cobalt-institute"],
    units: [
      { id: "phone", label: "Smartphone-Akku (≈ 7 g)", factor: 0.007 },
      { id: "laptop", label: "Laptop-Akku (≈ 30 g)", factor: 0.03 },
      { id: "ev", label: "E-Auto-Akku (≈ 8 kg)", factor: 8, note: "stark abhängig von der Zellchemie" },
      { id: "kg", label: "Kilogramm", factor: 1 },
    ],
    defaultUnitId: "phone",
    deaths: [
      {
        id: "co-asm",
        phase: "beschaffung",
        label: "Einstürze in handgegrabenen Schächten",
        cause: "arbeitsunfall",
        perYear: { low: 100, best: 500, high: 2_000 },
        region: "DR Kongo (Lualaba, Haut-Katanga)",
        sourceIds: ["amnesty-cobalt", "delve"],
      },
      {
        id: "co-violence",
        phase: "beschaffung",
        label: "Gewalt bei Räumungen und durch Sicherheitskräfte",
        cause: "gewalt",
        perYear: { low: 10, best: 50, high: 200 },
        region: "DR Kongo",
        sourceIds: ["acled", "amnesty-cobalt"],
      },
      {
        id: "co-industrial",
        phase: "beschaffung",
        label: "Unfälle im industriellen Bergbau",
        cause: "arbeitsunfall",
        perYear: { low: 10, best: 30, high: 80 },
        sourceIds: ["ilostat"],
      },
      {
        id: "co-dust",
        phase: "beschaffung",
        label: "Lungenerkrankungen durch Kobaltstaub",
        cause: "umwelt",
        perYear: null,
        note: "Hartmetall-Lunge und Atemwegserkrankungen sind dokumentiert, Todeszahlen fehlen.",
        sourceIds: ["amnesty-cobalt"],
      },
    ],
    confidence: "niedrig",
  },
  {
    id: "kokain",
    name: "Kokain",
    category: "Drogen",
    tags: ["Droge", "Illegal", "Konfliktrohstoff", "Stimulans", "Pflanzlich", "Gefahrstoff", "Giftig"],
    summary:
      "Kokain wird in den Andenländern produziert und über Mittelamerika, die Karibik und Westafrika geschmuggelt. Tote entstehen sowohl im Handel (Kartellgewalt) als auch beim Konsum.",
    baseUnit: "kg",
    annualVolume: { low: 2_700_000, best: 3_700_000, high: 3_700_000 },
    volumeLabel: "Weltproduktion, reine Substanz",
    volumeSourceIds: ["unodc-wdr"],
    units: [
      {
        id: "line",
        label: "Line",
        factor: 0.00004,
        note: "≈ 50–100 mg Straßenware bei ~60 % Reinheit, umgerechnet auf Reinsubstanz",
      },
      { id: "g", label: "Gramm (rein)", factor: 0.001 },
      { id: "kg", label: "Kilogramm (rein)", factor: 1 },
    ],
    defaultUnitId: "line",
    deaths: [
      {
        id: "coc-cartel",
        phase: "beschaffung",
        label: "Kartell- und Bandengewalt entlang der Schmuggelrouten",
        cause: "kriminalitaet",
        perYear: { low: 10_000, best: 25_000, high: 50_000 },
        region: "Mexiko, Kolumbien, Ecuador, Mittelamerika, Karibik",
        note: "Nur ein Teil der Morde ist kokainbedingt; Kartelle handeln auch mit anderen Drogen, Menschen und Waffen.",
        sourceIds: ["inegi", "ucdp", "insight-crime"],
      },
      {
        id: "coc-production",
        phase: "beschaffung",
        label: "Unfälle in Dschungellaboren und beim Anbau",
        cause: "arbeitsunfall",
        perYear: { low: 50, best: 200, high: 1_000 },
        region: "Kolumbien, Peru, Bolivien",
        sourceIds: ["unodc-wdr"],
      },
      {
        id: "coc-overdose",
        phase: "nutzung",
        label: "Überdosis und Herz-Kreislauf-Versagen",
        cause: "produktgefahr",
        perYear: { low: 15_000, best: 30_000, high: 60_000 },
        region: "vor allem USA und Europa",
        note: "Häufig Mischkonsum mit Opioiden (Fentanyl); eine Zuordnung allein zum Kokain ist unsicher.",
        sourceIds: ["cdc-overdose", "euda", "gbd"],
      },
      {
        id: "coc-street",
        phase: "nutzung",
        label: "Gewalt im Straßenhandel und Beschaffungsdelikte",
        cause: "kriminalitaet",
        perYear: { low: 1_000, best: 3_000, high: 10_000 },
        sourceIds: ["euda"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS06", "GHS08"],
      h: [
        { code: "H301", text: "Giftig bei Verschlucken." },
        { code: "H317", text: "Kann allergische Hautreaktionen verursachen." },
        {
          code: "H360",
          text: "Kann die Fruchtbarkeit beeinträchtigen oder das Kind im Mutterleib schädigen.",
        },
      ],
      p: [
        { code: "P201", text: "Vor Gebrauch besondere Anweisungen einholen." },
        { code: "P261", text: "Einatmen von Staub vermeiden." },
        { code: "P270", text: "Bei Gebrauch nicht essen, trinken oder rauchen." },
        { code: "P280", text: "Schutzhandschuhe/Schutzkleidung tragen." },
        {
          code: "P301+P310",
          text: "BEI VERSCHLUCKEN: Sofort GIFTINFORMATIONSZENTRUM oder Arzt anrufen.",
        },
        {
          code: "P308+P313",
          text: "BEI Exposition oder falls betroffen: Ärztlichen Rat einholen/ärztliche Hilfe hinzuziehen.",
        },
        { code: "P405", text: "Unter Verschluss aufbewahren." },
        { code: "P501", text: "Inhalt/Behälter einer zugelassenen Entsorgung zuführen." },
      ],
      basis:
        "Kokainhydrochlorid (übliche Form der Straßenware). Keine harmonisierte Einstufung; Selbsteinstufung der Mehrheit der Meldungen im ECHA C&L-Verzeichnis",
      sourceIds: ["echa-cl", "pubchem"],
    },
    confidence: "niedrig",
    notes: [
      "Produktion und Einheiten beziehen sich auf reines Kokain. Straßenware ist gestreckt; eine Line enthält deshalb weniger Wirkstoff, als ihr Gewicht vermuten lässt.",
    ],
  },
  {
    id: "alkohol",
    name: "Alkohol",
    category: "Genussmittel",
    tags: ["Droge", "Legal", "Genussmittel", "Alltag"],
    summary:
      "Alkohol ist legal, aber für Millionen Todesfälle pro Jahr verantwortlich: durch Krebs, Leberzirrhose, Herz-Kreislauf-Erkrankungen, Unfälle und Gewalt unter Alkoholeinfluss.",
    baseUnit: "L Reinalkohol",
    annualVolume: {
      low: 30_000_000_000,
      best: 32_000_000_000,
      high: 35_000_000_000,
    },
    volumeLabel: "Weltverbrauch (≈ 5,5 L Reinalkohol pro Kopf ab 15 Jahren)",
    volumeSourceIds: ["who-alcohol"],
    units: [
      { id: "beer", label: "Bier 0,5 l (5 %)", factor: 0.025 },
      { id: "wine", label: "Glas Wein 0,2 l (12 %)", factor: 0.024 },
      { id: "shot", label: "Schnaps 2 cl (40 %)", factor: 0.008 },
      { id: "vodka", label: "Flasche Wodka 0,7 l", factor: 0.28 },
      { id: "l", label: "Liter Reinalkohol", factor: 1 },
    ],
    defaultUnitId: "beer",
    deaths: [
      {
        id: "alc-health",
        phase: "nutzung",
        label: "Krankheiten (Krebs, Leber, Herz-Kreislauf), Vergiftungen",
        cause: "produktgefahr",
        perYear: { low: 1_700_000, best: 1_950_000, high: 2_200_000 },
        sourceIds: ["who-alcohol", "gbd"],
      },
      {
        id: "alc-injury",
        phase: "nutzung",
        label: "Verkehrsunfälle, Stürze, Gewalt und Suizid unter Alkoholeinfluss",
        cause: "produktgefahr",
        contributing: ["gewalt"],
        perYear: { low: 550_000, best: 650_000, high: 800_000 },
        sourceIds: ["who-alcohol", "gbd"],
      },
    ],
    confidence: "mittel",
    notes: [
      "Vergiftungen durch gepanschte Spirituosen werden beim Produkt Methanol gezählt.",
    ],
  },
  {
    id: "tabak",
    name: "Tabak",
    category: "Genussmittel",
    tags: ["Droge", "Legal", "Genussmittel", "Alltag"],
    summary:
      "Tabak ist das tödlichste legale Konsumprodukt. Die WHO zählt über 8 Millionen Tote pro Jahr, davon rund 1,3 Millionen durch Passivrauchen.",
    baseUnit: "Zigarette",
    annualVolume: {
      low: 5_000_000_000_000,
      best: 5_200_000_000_000,
      high: 5_400_000_000_000,
    },
    volumeLabel: "Weltweit gerauchte Zigaretten",
    volumeSourceIds: ["tobacco-atlas"],
    units: [
      { id: "cig", label: "Zigarette", factor: 1 },
      { id: "pack", label: "Schachtel (20 Stück)", factor: 20 },
      { id: "carton", label: "Stange (200 Stück)", factor: 200 },
      { id: "packyear", label: "Packungsjahr", factor: 7_300, note: "1 Schachtel täglich über 1 Jahr" },
    ],
    defaultUnitId: "pack",
    deaths: [
      {
        id: "tob-active",
        phase: "nutzung",
        label: "Rauchen (Krebs, COPD, Herz-Kreislauf)",
        cause: "produktgefahr",
        perYear: { low: 6_500_000, best: 7_000_000, high: 7_500_000 },
        sourceIds: ["who-tobacco", "gbd"],
      },
      {
        id: "tob-passive",
        phase: "nutzung",
        label: "Passivrauchen",
        cause: "produktgefahr",
        perYear: { low: 1_100_000, best: 1_300_000, high: 1_500_000 },
        sourceIds: ["who-tobacco"],
      },
      {
        id: "tob-farming",
        phase: "beschaffung",
        label: "Nikotinvergiftung und Pestizide beim Anbau",
        cause: "umwelt",
        perYear: null,
        note: "Grüne Tabakkrankheit ist häufig, aber selten tödlich; keine belastbaren Zahlen.",
        sourceIds: ["tobacco-atlas"],
      },
    ],
    confidence: "mittel",
    notes: [
      "Die Todeszahlen umfassen alle Tabakprodukte, die Verbrauchsmenge nur Zigaretten. Der Wert pro Zigarette ist daher leicht überschätzt.",
    ],
  },
  {
    id: "methanol",
    name: "Methanol",
    category: "Chemikalien",
    tags: ["Chemikalie", "Gefahrstoff", "Lösungsmittel", "Giftig"],
    summary:
      "Methanol ist eine Grundchemikalie für Kunststoffe, Lacke und Kraftstoffe. Die meisten Todesfälle entstehen durch illegal gepanschte Spirituosen, in denen Methanol statt Ethanol steckt.",
    baseUnit: "kg",
    annualVolume: {
      low: 95_000_000_000,
      best: 105_000_000_000,
      high: 115_000_000_000,
    },
    volumeLabel: "Weltproduktion",
    volumeSourceIds: ["methanol-institute"],
    units: [
      { id: "l", label: "Liter", factor: 0.792, note: "Dichte 0,792 kg/l" },
      { id: "kg", label: "Kilogramm", factor: 1 },
      { id: "t", label: "Tonne", factor: 1_000 },
    ],
    defaultUnitId: "l",
    deaths: [
      {
        id: "meoh-adulterated",
        phase: "nutzung",
        label: "Vergiftung durch gepanschte Spirituosen",
        cause: "produktgefahr",
        contributing: ["kriminalitaet"],
        perYear: { low: 300, best: 1_000, high: 3_000 },
        region: "Indien, Indonesien, Iran, Russland, Ostafrika",
        note: "Die Giftigkeit tötet, ausgelöst wird der Konsum aber durch illegale Panscherei.",
        sourceIds: ["gbd"],
      },
      {
        id: "meoh-industrial",
        phase: "beschaffung",
        label: "Brände und Explosionen in Produktion und Transport",
        cause: "arbeitsunfall",
        contributing: ["produktgefahr"],
        perYear: { low: 5, best: 20, high: 80 },
        sourceIds: ["emars"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS02", "GHS06", "GHS08"],
      h: [
        { code: "H225", text: "Flüssigkeit und Dampf leicht entzündbar." },
        { code: "H301", text: "Giftig bei Verschlucken." },
        { code: "H311", text: "Giftig bei Hautkontakt." },
        { code: "H331", text: "Giftig bei Einatmen." },
        { code: "H370", text: "Schädigt die Organe (Augen, Zentralnervensystem)." },
      ],
      p: [
        {
          code: "P210",
          text: "Von Hitze, heißen Oberflächen, Funken, offenen Flammen sowie anderen Zündquellenarten fernhalten. Nicht rauchen.",
        },
        { code: "P260", text: "Dampf nicht einatmen." },
        { code: "P280", text: "Schutzhandschuhe/Schutzkleidung/Augenschutz tragen." },
        {
          code: "P301+P310",
          text: "BEI VERSCHLUCKEN: Sofort GIFTINFORMATIONSZENTRUM oder Arzt anrufen.",
        },
        {
          code: "P403+P233",
          text: "An einem gut belüfteten Ort aufbewahren. Behälter dicht verschlossen halten.",
        },
      ],
      basis: "Harmonisierte Einstufung nach CLP-Verordnung, Anhang VI",
      sourceIds: ["echa-cl", "gestis"],
    },
    confidence: "niedrig",
  },
  {
    id: "ammoniumnitrat",
    name: "Ammoniumnitrat",
    category: "Sprengstoffe",
    tags: ["Chemikalie", "Gefahrstoff", "Dünger", "Explosiv"],
    summary:
      "Ammoniumnitrat ist einer der wichtigsten Stickstoffdünger und Grundstoff für Bergbausprengstoffe. Falsch gelagert kann es explodieren, wie 2020 im Hafen von Beirut.",
    baseUnit: "kg",
    annualVolume: {
      low: 18_000_000_000,
      best: 22_000_000_000,
      high: 25_000_000_000,
    },
    volumeLabel: "Weltproduktion",
    volumeSourceIds: ["usgs-mcs"],
    units: [
      { id: "kg", label: "Kilogramm", factor: 1 },
      { id: "bag", label: "Düngersack (25 kg)", factor: 25 },
      { id: "t", label: "Tonne", factor: 1_000 },
    ],
    defaultUnitId: "t",
    deaths: [
      {
        id: "an-disaster",
        phase: "beschaffung",
        label: "Explosionen bei Lagerung und Transport",
        cause: "produktgefahr",
        contributing: ["arbeitsunfall"],
        perYear: { low: 10, best: 30, high: 80 },
        note: "Gemittelt über 2000–2024; einzelne Katastrophen (Toulouse 2001, Beirut 2020) dominieren.",
        sourceIds: ["emars"],
      },
      {
        id: "an-attacks",
        phase: "nutzung",
        label: "Anschläge mit Sprengstoff auf Ammoniumnitrat-Basis",
        cause: "gewalt",
        contributing: ["produktgefahr"],
        perYear: { low: 20, best: 100, high: 400 },
        note: "Gemittelt über 2000–2024.",
        sourceIds: ["ucdp", "acled"],
      },
    ],
    hazards: {
      signalWord: "Achtung",
      pictograms: ["GHS03", "GHS07"],
      h: [
        { code: "H272", text: "Kann Brand verstärken; Oxidationsmittel." },
        { code: "H319", text: "Verursacht schwere Augenreizung." },
      ],
      p: [
        {
          code: "P210",
          text: "Von Hitze, heißen Oberflächen, Funken, offenen Flammen sowie anderen Zündquellenarten fernhalten. Nicht rauchen.",
        },
        { code: "P220", text: "Von Kleidung und anderen brennbaren Materialien fernhalten." },
        { code: "P280", text: "Schutzhandschuhe/Augenschutz tragen." },
        {
          code: "P305+P351+P338",
          text: "BEI KONTAKT MIT DEN AUGEN: Einige Minuten lang behutsam mit Wasser spülen. Eventuell vorhandene Kontaktlinsen nach Möglichkeit entfernen. Weiter spülen.",
        },
      ],
      basis: "Übliche Selbsteinstufung der Hersteller (keine harmonisierte Einstufung)",
      sourceIds: ["echa-cl", "gestis"],
    },
    confidence: "niedrig",
  },
]

export const PRODUCTS: Product[] = [
  ...BASE_PRODUCTS,
  ...MINING_PRODUCTS,
  ...DRUG_PRODUCTS,
  ...MORE_PRODUCTS,
  ...PESTICIDE_PRODUCTS,
  ...EXPLOSIVE_PRODUCTS,
]

/** Produkte, deren Zahlen in einer Sammelgruppe bereits enthalten sind. */
export function groupMembers(groupId: string): Product[] {
  return PRODUCTS.filter((p) => p.groupId === groupId)
}

export const PRODUCT_BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p])) as Record<
  string,
  Product
>

export const ALL_TAGS: { tag: string; count: number }[] = (() => {
  const counts = new Map<string, number>()
  for (const p of PRODUCTS) for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1)
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "de"))
})()

export const CATEGORIES: string[] = [...new Set(PRODUCTS.map((p) => p.category))]
