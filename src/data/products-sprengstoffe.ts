import type { GhsStatement, Product } from "./types"

/**
 * STARTDATEN – GROBE SCHÄTZWERTE, siehe Hinweis in products.ts.
 *
 * Sprengstoffe. Weltweite Mengen sind nicht amtlich erfasst (zivil: grobe Hochrechnung
 * aus Länderangaben; militärisch: Schätzung aus Munitionsproduktion). Ammoniumnitrat
 * steht in products.ts; Lagerexplosionen und Anschläge mit Ammoniumnitrat werden dort
 * gezählt, nicht hier.
 *
 * Gefahrenhinweise: Explosivstoffe sind nach CLP noch in Unterklassen eingestuft (H200–H205).
 * Im aktuellen UN-GHS wurden diese Unterklassen durch neue Kategorien ersetzt; die EU hat
 * das noch nicht übernommen.
 */

const T = 1_000 // kg

// Häufige P-Sätze für Explosivstoffe, amtlicher Wortlaut nach CLP Anhang IV
export const P_EXPL = {
  p210: {
    code: "P210",
    text: "Von Hitze, heißen Oberflächen, Funken, offenen Flammen sowie anderen Zündquellenarten fernhalten. Nicht rauchen.",
  },
  p234: { code: "P234", text: "Nur in Originalverpackung aufbewahren." },
  p240: { code: "P240", text: "Behälter und zu befüllende Anlage erden." },
  p250: { code: "P250", text: "Nicht schleifen/stoßen/reiben." },
  p260: { code: "P260", text: "Staub nicht einatmen." },
  p273: { code: "P273", text: "Freisetzung in die Umwelt vermeiden." },
  p280: { code: "P280", text: "Schutzhandschuhe/Schutzkleidung/Augenschutz/Gesichtsschutz tragen." },
  p301_310: {
    code: "P301+P310",
    text: "BEI VERSCHLUCKEN: Sofort GIFTINFORMATIONSZENTRUM oder Arzt anrufen.",
  },
  p370_372_380_373: {
    code: "P370+P372+P380+P373",
    text: "Bei Brand: Explosionsgefahr. Umgebung räumen. KEINE Brandbekämpfung, wenn das Feuer explosive Stoffe/Gemische/Erzeugnisse erreicht.",
  },
  p401: { code: "P401", text: "Aufbewahren gemäß den nationalen Vorschriften für Explosivstoffe." },
  p501: { code: "P501", text: "Inhalt/Behälter einer zugelassenen Entsorgung zuführen." },
} satisfies Record<string, GhsStatement>

export const H201 = { code: "H201", text: "Explosiv, Gefahr der Massenexplosion." }

const P = P_EXPL

export const EXPLOSIVE_PRODUCTS: Product[] = [
  {
    id: "militaersprengstoff",
    name: "Militärsprengstoff",
    category: "Sprengstoffe",
    tags: ["Explosiv", "Waffe", "Krieg", "Gefahrstoff", "Giftig"],
    summary:
      "TNT, Hexogen (RDX) und Oktogen füllen Granaten, Bomben, Raketen und Drohnen. Explosivwaffen verursachen den größten Teil der Toten in heutigen Kriegen. Werden sie in bewohnten Gebieten eingesetzt, sind rund neun von zehn Opfern Zivilisten. Was nicht explodiert, tötet noch Jahrzehnte später.",
    baseUnit: "kg",
    annualVolume: { low: 80_000 * T, best: 150_000 * T, high: 300_000 * T },
    volumeLabel: "Verbrauch an Sprengstoff in Munition (grobe Schätzung, Kriegsjahre seit 2022)",
    volumeSourceIds: ["aoav", "small-arms-survey"],
    units: [
      { id: "drone", label: "Sprengladung einer FPV-Drohne (≈ 1 kg)", factor: 1 },
      { id: "shell", label: "Artilleriegranate 155 mm (≈ 8 kg)", factor: 8 },
      { id: "bomb", label: "Fliegerbombe 250 kg (≈ 90 kg)", factor: 90 },
      { id: "kg", label: "Kilogramm", factor: 1 },
      { id: "t", label: "Tonne", factor: 1_000 },
    ],
    defaultUnitId: "shell",
    deaths: [
      {
        id: "mil-war",
        phase: "nutzung",
        label: "Explosivwaffen in Kriegen (Artillerie, Bomben, Raketen, Drohnen)",
        cause: "gewalt",
        perYear: { low: 50_000, best: 100_000, high: 200_000 },
        region: "Ukraine, Russland, Gaza, Sudan, Myanmar, Jemen",
        note: "Eigene Größenordnung aus der Zahl der Kriegstoten und dem Anteil der Explosivwaffen daran; Soldaten und Zivilisten zusammen.",
        sourceIds: ["ucdp", "aoav", "acled"],
      },
      {
        id: "mil-uxo",
        phase: "nutzung",
        label: "Landminen, Blindgänger und Sprengfallen",
        cause: "produktgefahr",
        contributing: ["gewalt"],
        perYear: { low: 1_500, best: 2_000, high: 3_000 },
        region: "Myanmar, Syrien, Afghanistan, Ukraine, Jemen",
        note: "2023 wurden rund 5.800 Opfer erfasst, knapp 2.000 davon tot; die meisten Opfer sind Zivilisten, viele davon Kinder.",
        sourceIds: ["landmine-monitor"],
      },
      {
        id: "mil-depots",
        phase: "beschaffung",
        label: "Explosionen in Munitionsfabriken und -lagern",
        cause: "arbeitsunfall",
        contributing: ["produktgefahr"],
        perYear: { low: 50, best: 300, high: 1_500 },
        note: "Gemittelt; einzelne Katastrophen dominieren (Lagos 2002 über 1.000 Tote, Brazzaville 2012 rund 300 Tote).",
        sourceIds: ["small-arms-survey"],
      },
      {
        id: "mil-tox",
        phase: "beschaffung",
        label: "TNT-Vergiftung bei Arbeitern (Blutarmut, Leberschäden)",
        cause: "umwelt",
        perYear: null,
        note: "In beiden Weltkriegen färbte TNT die Haut von Munitionsarbeiterinnen gelb („Canary Girls“); Hunderte starben.",
        sourceIds: ["gestis"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS01", "GHS06", "GHS08", "GHS09"],
      h: [
        H201,
        { code: "H301", text: "Giftig bei Verschlucken." },
        { code: "H311", text: "Giftig bei Hautkontakt." },
        { code: "H331", text: "Giftig bei Einatmen." },
        {
          code: "H373",
          text: "Kann die Organe schädigen bei längerer oder wiederholter Exposition.",
        },
        { code: "H411", text: "Giftig für Wasserorganismen, mit langfristiger Wirkung." },
      ],
      p: [P.p210, P.p250, P.p260, P.p273, P.p280, P.p301_310, P.p370_372_380_373, P.p401, P.p501],
      basis:
        "Beispielstoff 2,4,6-Trinitrotoluol (TNT), harmonisierte Einstufung nach CLP-Verordnung, Anhang VI. Hexogen ist nicht harmonisiert eingestuft; Hersteller melden H201 und H301",
      sourceIds: ["echa-cl", "pubchem", "gestis"],
    },
    confidence: "sehr-niedrig",
    notes: [
      "Keine Quelle erfasst den weltweiten Sprengstoffverbrauch in Munition. Die Spanne beruht auf Schätzungen zur Granatenproduktion seit 2022 (mehrere Millionen Stück pro Jahr) und ist sehr unsicher.",
      "Hexogen und Nitropenta (PETN) sind Hauptbestandteile von Plastiksprengstoffen wie C-4 und Semtex. Beim Anschlag auf den Pan-Am-Flug 103 über Lockerbie 1988 (270 Tote) wurde Semtex verwendet.",
      "In Nord- und Ostsee liegen nach Schätzungen rund 1,6 Millionen Tonnen Munition aus den Weltkriegen. Das TNT rostet frei und gelangt in Muscheln und Fische.",
    ],
  },

  {
    id: "industriesprengstoff",
    name: "Industriesprengstoff",
    category: "Sprengstoffe",
    tags: ["Explosiv", "Bergbau", "Bau", "Gefahrstoff"],
    summary:
      "Ohne Sprengstoff kein Erz, keine Kohle, kein Schotter und kaum ein Tunnel. Heute sprengt man meist mit Emulsionssprengstoff und ANFO (Ammoniumnitrat mit Diesel); das Dynamit von Alfred Nobel ist fast verschwunden. Tote gibt es bei Sprengungen, durch Steinschlag und bei Transportunfällen.",
    baseUnit: "kg",
    annualVolume: { low: 10_000_000 * T, best: 15_000_000 * T, high: 20_000_000 * T },
    volumeLabel: "Weltverbrauch gewerblicher Sprengstoffe (grobe Hochrechnung)",
    volumeSourceIds: ["usgs-explosives"],
    units: [
      { id: "kg", label: "Kilogramm", factor: 1 },
      { id: "hole", label: "Bohrloch im Tagebau (≈ 500 kg)", factor: 500 },
      { id: "t", label: "Tonne", factor: 1_000 },
      { id: "truck", label: "Lkw-Ladung (≈ 20 t)", factor: 20_000 },
    ],
    defaultUnitId: "t",
    deaths: [
      {
        id: "ind-blasting",
        phase: "nutzung",
        label: "Sprengunfälle in Bergbau, Steinbrüchen und Tunnelbau",
        cause: "arbeitsunfall",
        contributing: ["produktgefahr"],
        perYear: { low: 200, best: 600, high: 2_000 },
        region: "China, Indien, Indonesien, Afrika, Lateinamerika",
        note: "Steinschlag, Versager, die später detonieren, und zu frühe Zündung. Im Kleinbergbau wird oft ohne Ausbildung gesprengt.",
        sourceIds: ["ilostat"],
      },
      {
        id: "ind-transport",
        phase: "beschaffung",
        label: "Explosionen bei Transport und Lagerung",
        cause: "produktgefahr",
        contributing: ["arbeitsunfall"],
        perYear: { low: 20, best: 80, high: 300 },
        note: "Beispiel: 2022 explodierte in Apiate (Ghana) ein Lkw mit Bergbausprengstoff und zerstörte das Dorf; 13 Menschen starben.",
        sourceIds: ["ilostat", "emars"],
      },
      {
        id: "ind-misuse",
        phase: "nutzung",
        label: "Gestohlener Sprengstoff für Dynamitfischerei, illegalen Bergbau und Anschläge",
        cause: "kriminalitaet",
        perYear: null,
        note: "Anschläge mit Ammoniumnitrat werden beim Produkt Ammoniumnitrat gezählt.",
        sourceIds: ["insight-crime"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS01"],
      h: [H201],
      p: [P.p210, P.p234, P.p240, P.p250, P.p280, P.p370_372_380_373, P.p401, P.p501],
      basis:
        "Beispiel: gewerblicher Sprengstoff der Unterklasse 1.1D (Emulsion, ANFO), Einstufung aus der Prüfung für den Gefahrguttransport",
      sourceIds: ["echa-cl", "bam"],
    },
    confidence: "sehr-niedrig",
    notes: [
      "Größte Verbraucher sind China, die USA, Australien, Russland und Indien; die Weltmenge ist nicht amtlich erfasst.",
      "Nobels Dynamit (1867) machte Nitroglycerin handhabbar. Nitroglycerin ist bis heute auch ein Herzmedikament: In winziger Menge erweitert es die Herzkranzgefäße.",
      "Ammoniumnitrat ist der wichtigste Rohstoff; Explosionen von Ammoniumnitrat-Lagern und Anschläge stehen beim Produkt Ammoniumnitrat.",
    ],
  },

  {
    id: "feuerwerk",
    name: "Feuerwerk",
    category: "Sprengstoffe",
    tags: ["Explosiv", "Alltag", "Legal", "Gefahrstoff"],
    summary:
      "Feuerwerk ist der Sprengstoff, den jeder kaufen kann. Rund 90 % stammen aus China, ein großer Teil davon aus Liuyang; in Indien aus Sivakasi. Die meisten Toten gibt es nicht an Silvester, sondern bei Explosionen in Fabriken und Lagern.",
    baseUnit: "kg",
    annualVolume: { low: 500_000 * T, best: 1_000_000 * T, high: 2_000_000 * T },
    volumeLabel: "Weltweit verkauftes Feuerwerk, Bruttogewicht (grobe Schätzung)",
    volumeSourceIds: ["bam"],
    units: [
      { id: "rocket", label: "Rakete (≈ 0,1 kg)", factor: 0.1 },
      { id: "battery", label: "Batteriefeuerwerk (≈ 1 kg)", factor: 1 },
      { id: "nye", label: "Silvestereinkauf (≈ 5 kg)", factor: 5 },
      { id: "t", label: "Tonne", factor: 1_000 },
    ],
    defaultUnitId: "nye",
    deaths: [
      {
        id: "fw-factory",
        phase: "beschaffung",
        label: "Explosionen in Feuerwerksfabriken, Lagern und auf Märkten",
        cause: "arbeitsunfall",
        contributing: ["produktgefahr"],
        perYear: { low: 150, best: 400, high: 1_000 },
        region: "Indien (Sivakasi), China, Indonesien, Pakistan, Mexiko",
        note: "Beispiele: Markt von Tultepec (Mexiko) 2016 mit 42 Toten, Enschede (Niederlande) 2000 mit 23 Toten. In Indien sterben fast jedes Jahr Dutzende in Fabriken, darunter Kinder.",
        sourceIds: ["ilostat", "emars"],
      },
      {
        id: "fw-use",
        phase: "nutzung",
        label: "Unfälle beim Abbrennen (Silvester, Feste, Hochzeiten)",
        cause: "produktgefahr",
        perYear: { low: 100, best: 300, high: 800 },
        region: "Philippinen, Indien, Südamerika, USA, Europa",
        note: "In Deutschland starben in der Silvesternacht 2024/25 mehrere Menschen, vor allem durch nicht zugelassene Kugelbomben.",
        sourceIds: ["destatis", "gbd"],
      },
      {
        id: "fw-fire",
        phase: "nutzung",
        label: "Brände und Feinstaub",
        cause: "umwelt",
        perYear: null,
        sourceIds: ["umweltbundesamt"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS01"],
      h: [H201],
      p: [P.p210, P.p240, P.p250, P.p280, P.p370_372_380_373, P.p401, P.p501],
      basis:
        "Beispielstoff Schwarzpulver (Unterklasse 1.1D). Feuerwerkskörper selbst tragen keine CLP-Kennzeichnung, sondern sind nach der EU-Pyrotechnik-Richtlinie in die Kategorien F1 bis F4 eingeteilt",
      sourceIds: ["bam", "echa-cl"],
    },
    confidence: "sehr-niedrig",
    notes: [
      "Die Weltmenge an Feuerwerk ist nicht erfasst; Zahlen zu Fabrikunglücken stammen aus Einzelmeldungen.",
      "Schwarzpulver ist der älteste Sprengstoff, im 9. Jahrhundert in China erfunden.",
    ],
  },
]
