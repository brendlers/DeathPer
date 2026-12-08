import type { Product, Range, Unit } from "./types"

/**
 * STARTDATEN – GROBE SCHÄTZWERTE, siehe Hinweis in products.ts.
 */

const STROM_UNITS: Unit[] = [
  { id: "phone", label: "Smartphone-Ladung (≈ 15 Wh)", factor: 0.015 },
  { id: "ev100", label: "E-Auto, 100 km (≈ 18 kWh)", factor: 18 },
  { id: "kwh", label: "Kilowattstunde", factor: 1 },
  {
    id: "household",
    label: "Haushalt, 1 Jahr (≈ 3.500 kWh)",
    factor: 3_500,
    note: "Durchschnittlicher 2-Personen-Haushalt in Deutschland",
  },
  { id: "twh", label: "Terawattstunde", factor: 1_000_000_000 },
]

const TWH = 1_000_000_000 // kWh

function strom(opts: {
  id: string
  name: string
  tags: string[]
  summary: string
  twh: Range
  deaths: Product["deaths"]
  confidence: Product["confidence"]
  notes?: string[]
}): Product {
  return {
    id: opts.id,
    name: opts.name,
    category: "Energie",
    tags: ["Energie", "Strom", "Alltag", ...opts.tags],
    summary: opts.summary,
    baseUnit: "kWh",
    annualVolume: {
      low: opts.twh.low * TWH,
      best: opts.twh.best * TWH,
      high: opts.twh.high * TWH,
    },
    volumeLabel: "Weltweite Stromerzeugung",
    volumeSourceIds: ["ember"],
    units: STROM_UNITS,
    defaultUnitId: "household",
    deaths: opts.deaths,
    confidence: opts.confidence,
    notes: [
      "Todesraten pro TWh nach Markandya & Wilkinson (2007) und Sovacool et al. (2016), aufbereitet von Our World in Data, hochgerechnet auf die heutige Weltstromerzeugung.",
      ...(opts.notes ?? []),
    ],
  }
}

export const MORE_PRODUCTS: Product[] = [
  strom({
    id: "kohlestrom",
    name: "Kohlestrom",
    tags: ["Fossil", "Bergbau"],
    summary:
      "Kohle ist die tödlichste Art, Strom zu erzeugen: rund 25 Tote pro Terawattstunde, fast alle durch Feinstaub und Abgase. Dazu kommen Grubenunglücke beim Abbau.",
    twh: { low: 10_000, best: 10_400, high: 10_700 },
    deaths: [
      {
        id: "coal-air",
        phase: "nutzung",
        label: "Luftverschmutzung (Feinstaub, Schwefeldioxid, Stickoxide)",
        cause: "umwelt",
        perYear: { low: 150_000, best: 254_000, high: 400_000 },
        region: "vor allem China und Indien",
        sourceIds: ["owid-energy", "gbd"],
      },
      {
        id: "coal-mining",
        phase: "beschaffung",
        label: "Grubenunglücke, Explosionen und Einstürze im Kohlebergbau",
        cause: "arbeitsunfall",
        perYear: { low: 500, best: 1_500, high: 4_000 },
        region: "China, Indien, Indonesien, Kolumbien, Türkei",
        sourceIds: ["owid-energy", "ilostat"],
      },
      {
        id: "coal-lung",
        phase: "beschaffung",
        label: "Staublunge bei Bergleuten",
        cause: "umwelt",
        perYear: null,
        note: "In den Raten pro TWh nur teilweise enthalten.",
        sourceIds: ["gbd"],
      },
    ],
    confidence: "mittel",
  }),
  strom({
    id: "gasstrom",
    name: "Gasstrom",
    tags: ["Fossil"],
    summary:
      "Erdgas verbrennt deutlich sauberer als Kohle, verursacht aber immer noch knapp 3 Tote pro Terawattstunde. Hinzu kommen Explosionen bei Förderung und Transport.",
    twh: { low: 6_400, best: 6_600, high: 6_800 },
    deaths: [
      {
        id: "gas-air",
        phase: "nutzung",
        label: "Luftverschmutzung (Stickoxide, Feinstaub)",
        cause: "umwelt",
        perYear: { low: 10_000, best: 18_300, high: 30_000 },
        sourceIds: ["owid-energy"],
      },
      {
        id: "gas-accidents",
        phase: "beschaffung",
        label: "Explosionen und Unfälle bei Förderung, Pipelines und Lagerung",
        cause: "arbeitsunfall",
        contributing: ["produktgefahr"],
        perYear: { low: 100, best: 300, high: 800 },
        sourceIds: ["owid-energy"],
      },
    ],
    confidence: "mittel",
  }),
  strom({
    id: "atomstrom",
    name: "Atomstrom",
    tags: ["Atom", "Strahlung", "Bergbau"],
    summary:
      "Trotz Tschernobyl und Fukushima gehört Atomstrom zu den sichersten Energiequellen: etwa 0,03 Tote pro Terawattstunde. Die Schätzungen zu den Langzeitopfern von Tschernobyl gehen aber weit auseinander.",
    twh: { low: 2_600, best: 2_700, high: 2_800 },
    deaths: [
      {
        id: "nuc-disasters",
        phase: "nutzung",
        label: "Langzeitfolgen von Tschernobyl und Fukushima, über die Jahrzehnte gemittelt",
        cause: "produktgefahr",
        perYear: { low: 30, best: 60, high: 600 },
        note: "Für Tschernobyl reichen die Schätzungen von rund 4.000 (WHO/IAEA) bis zu mehreren Zehntausend Krebstoten.",
        sourceIds: ["owid-energy", "iaea"],
      },
      {
        id: "nuc-mining",
        phase: "beschaffung",
        label: "Uranbergbau und Betriebsunfälle",
        cause: "arbeitsunfall",
        perYear: { low: 5, best: 20, high: 60 },
        sourceIds: ["owid-energy"],
      },
    ],
    confidence: "niedrig",
  }),
  strom({
    id: "windstrom",
    name: "Windstrom",
    tags: ["Erneuerbar"],
    summary:
      "Windkraft verursacht etwa 0,04 Tote pro Terawattstunde, vor allem durch Stürze und Unfälle bei Bau und Wartung der Anlagen.",
    twh: { low: 2_200, best: 2_300, high: 2_500 },
    deaths: [
      {
        id: "wind-accidents",
        phase: "beschaffung",
        label: "Stürze und Unfälle bei Bau, Transport und Wartung",
        cause: "arbeitsunfall",
        perYear: { low: 50, best: 90, high: 150 },
        sourceIds: ["owid-energy"],
      },
    ],
    confidence: "mittel",
    notes: ["Der Rohstoffabbau für Anlagen (z. B. Seltene Erden) ist nicht enthalten."],
  }),
  strom({
    id: "solarstrom",
    name: "Solarstrom",
    tags: ["Erneuerbar"],
    summary:
      "Solarstrom ist mit etwa 0,02 Toten pro Terawattstunde die sicherste Energiequelle. Die meisten Opfer sind Monteure, die vom Dach stürzen.",
    twh: { low: 1_500, best: 1_600, high: 1_700 },
    deaths: [
      {
        id: "solar-falls",
        phase: "beschaffung",
        label: "Stürze bei der Dachmontage und Unfälle in der Produktion",
        cause: "arbeitsunfall",
        perYear: { low: 15, best: 30, high: 60 },
        sourceIds: ["owid-energy"],
      },
    ],
    confidence: "mittel",
    notes: ["Rohstoffabbau und Zwangsarbeit in der Polysilizium-Lieferkette sind nicht enthalten."],
  }),

  {
    id: "strassenverkehr",
    name: "Straßenverkehr",
    category: "Mobilität",
    tags: ["Mobilität", "Alltag", "Legal", "Fossil"],
    summary:
      "Jedes Jahr sterben rund 1,2 Millionen Menschen im Straßenverkehr, über die Hälfte davon Fußgänger, Rad- und Motorradfahrer. Abgase töten zusätzlich mehrere Hunderttausend.",
    baseUnit: "Fahrzeug-km",
    annualVolume: {
      low: 15_000_000_000_000,
      best: 20_000_000_000_000,
      high: 30_000_000_000_000,
    },
    volumeLabel: "Weltweite Fahrleistung aller Kraftfahrzeuge (grobe Hochrechnung)",
    volumeSourceIds: ["owid"],
    units: [
      { id: "km", label: "Kilometer", factor: 1 },
      { id: "commute", label: "Arbeitsweg hin und zurück (30 km)", factor: 30 },
      { id: "trip", label: "Urlaubsfahrt (1.000 km)", factor: 1_000 },
      { id: "year", label: "Jahresfahrleistung (≈ 12.000 km)", factor: 12_000 },
      { id: "lifetime", label: "Autoleben (≈ 200.000 km)", factor: 200_000 },
    ],
    defaultUnitId: "year",
    deaths: [
      {
        id: "road-crashes",
        phase: "nutzung",
        label: "Verkehrsunfälle",
        cause: "produktgefahr",
        perYear: { low: 1_100_000, best: 1_190_000, high: 1_350_000 },
        note: "92 % der Verkehrstoten sterben in Ländern mit niedrigem und mittlerem Einkommen.",
        sourceIds: ["who-road"],
      },
      {
        id: "road-exhaust",
        phase: "nutzung",
        label: "Abgase und Feinstaub aus dem Verkehr",
        cause: "umwelt",
        perYear: { low: 250_000, best: 385_000, high: 500_000 },
        sourceIds: ["icct"],
      },
    ],
    confidence: "sehr-niedrig",
    notes: [
      "Die weltweite Fahrleistung ist nicht amtlich erfasst. Der Wert pro Kilometer ist deshalb nur eine Größenordnung.",
      "Zum Vergleich Deutschland: rund 2.800 Verkehrstote bei etwa 750 Mrd. Fahrzeug-km, also 1 Toter pro rund 270 Mio. km – etwa 15-mal sicherer als der Weltdurchschnitt.",
    ],
  },

  {
    id: "salz",
    name: "Salz",
    category: "Ernährung",
    tags: ["Ernährung", "Alltag", "Legal"],
    summary:
      "Zu viel Salz treibt den Blutdruck hoch und führt zu Schlaganfällen und Herzinfarkten. Gemessen an den Todesfällen gehört salzreiche Ernährung zu den größten Ernährungsrisiken der Welt.",
    baseUnit: "g",
    annualVolume: {
      low: 28_000_000_000_000,
      best: 32_000_000_000_000,
      high: 35_000_000_000_000,
    },
    volumeLabel: "Weltweit gegessenes Salz (≈ 11 g pro Kopf und Tag)",
    volumeSourceIds: ["who-salt"],
    units: [
      { id: "pinch", label: "Prise (≈ 0,4 g)", factor: 0.4 },
      { id: "chips", label: "Tüte Chips 175 g (≈ 2 g)", factor: 2 },
      { id: "pizza", label: "Tiefkühlpizza (≈ 4 g)", factor: 4 },
      { id: "tsp", label: "Teelöffel (≈ 6 g)", factor: 6 },
      { id: "day", label: "Tagesration (≈ 11 g)", factor: 11 },
      { id: "kg", label: "Kilogramm", factor: 1_000 },
    ],
    defaultUnitId: "tsp",
    deaths: [
      {
        id: "salt-bp",
        phase: "nutzung",
        label: "Schlaganfall, Herzinfarkt und Nierenversagen durch Bluthochdruck",
        cause: "produktgefahr",
        perYear: { low: 900_000, best: 1_900_000, high: 3_200_000 },
        sourceIds: ["gbd", "who-salt"],
      },
    ],
    confidence: "niedrig",
    notes: [
      "Wie viele Tote genau dem Salz zuzurechnen sind, ist in der Forschung umstritten; daher die große Spanne.",
      "Die WHO empfiehlt höchstens 5 g Salz pro Tag, also weniger als die Hälfte des Weltdurchschnitts.",
    ],
  },

  {
    id: "asbest",
    name: "Asbest",
    category: "Chemikalien",
    tags: ["Chemikalie", "Gefahrstoff", "Krebserregend", "Bergbau", "Bau"],
    summary:
      "Asbest ist in Deutschland seit 1993 verboten, tötet aber weiter: Fasern, die vor Jahrzehnten eingeatmet wurden, verursachen heute Lungenkrebs und Mesotheliom. Weltweit werden noch über eine Million Tonnen pro Jahr abgebaut.",
    baseUnit: "kg",
    annualVolume: {
      low: 2_000_000_000,
      best: 4_000_000_000,
      high: 5_000_000_000,
    },
    volumeLabel: "Weltverbrauch zur Zeit der Exposition (Höhepunkt 1960–1990)",
    volumeSourceIds: ["usgs-mcs"],
    units: [
      { id: "g", label: "Gramm", factor: 0.001 },
      { id: "kg", label: "Kilogramm", factor: 1 },
      {
        id: "sheet",
        label: "Asbestzement-Wellplatte (≈ 2 kg Asbest)",
        factor: 2,
        note: "Asbestanteil 10–15 %",
      },
      { id: "t", label: "Tonne", factor: 1_000 },
    ],
    defaultUnitId: "kg",
    deaths: [
      {
        id: "asb-occupational",
        phase: "nutzung",
        label: "Lungenkrebs, Mesotheliom und Asbestose nach beruflicher Exposition",
        cause: "produktgefahr",
        perYear: { low: 170_000, best: 230_000, high: 300_000 },
        region: "weltweit, besonders frühere Industrieländer",
        sourceIds: ["gbd"],
      },
      {
        id: "asb-mining",
        phase: "beschaffung",
        label: "Bergleute und Anwohner von Asbestminen",
        cause: "umwelt",
        perYear: null,
        region: "Russland, Kasachstan, China",
        sourceIds: ["usgs-mcs"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS08"],
      h: [
        { code: "H350", text: "Kann Krebs erzeugen." },
        {
          code: "H372",
          text: "Schädigt die Organe (Lunge) bei längerer oder wiederholter Exposition durch Einatmen.",
        },
      ],
      p: [
        { code: "P201", text: "Vor Gebrauch besondere Anweisungen einholen." },
        { code: "P202", text: "Vor Gebrauch alle Sicherheitshinweise lesen und verstehen." },
        { code: "P260", text: "Staub nicht einatmen." },
        { code: "P280", text: "Schutzhandschuhe/Schutzkleidung/Atemschutz tragen." },
        {
          code: "P308+P313",
          text: "BEI Exposition oder falls betroffen: Ärztlichen Rat einholen/ärztliche Hilfe hinzuziehen.",
        },
        { code: "P405", text: "Unter Verschluss aufbewahren." },
        { code: "P501", text: "Inhalt/Behälter einer zugelassenen Entsorgung zuführen." },
      ],
      basis: "Harmonisierte Einstufung nach CLP-Verordnung, Anhang VI (Karz. 1A, STOT RE 1)",
      sourceIds: ["echa-cl", "gestis"],
    },
    confidence: "niedrig",
    notes: [
      "Zwischen Exposition und Erkrankung liegen 20 bis 50 Jahre. Deshalb wird durch die damals verbrauchte Menge geteilt, nicht durch die heutige Förderung (≈ 1,3 Mio. t).",
    ],
  },

  {
    id: "pestizide",
    name: "Pestizide gesamt",
    category: "Pestizide",
    tags: ["Chemikalie", "Gefahrstoff", "Giftig", "Landwirtschaft", "Pestizid"],
    summary:
      "Pflanzenschutzmittel gehören zu den tödlichsten Chemikalien überhaupt. Die meisten Opfer sind Menschen in ländlichen Regionen Asiens, Afrikas und Lateinamerikas, wo hochgiftige Mittel frei verkäuflich sind.",
    baseUnit: "kg",
    annualVolume: {
      low: 3_500_000_000,
      best: 3_700_000_000,
      high: 3_800_000_000,
    },
    volumeLabel: "Weltweiter Einsatz, Wirkstoffmenge",
    volumeSourceIds: ["faostat"],
    units: [
      { id: "g", label: "Gramm Wirkstoff", factor: 0.001 },
      { id: "kg", label: "Kilogramm Wirkstoff", factor: 1 },
      { id: "canister", label: "Kanister Spritzmittel 5 l (≈ 1 kg Wirkstoff)", factor: 1 },
      { id: "t", label: "Tonne Wirkstoff", factor: 1_000 },
    ],
    defaultUnitId: "kg",
    deaths: [
      {
        id: "pest-self",
        phase: "nutzung",
        label: "Vergiftungen, überwiegend Suizide",
        cause: "produktgefahr",
        perYear: { low: 80_000, best: 110_000, high: 170_000 },
        region: "Indien, China, Sri Lanka, Lateinamerika, Afrika",
        note: "Verbote hochgefährlicher Pestizide gehören zu den wirksamsten Maßnahmen der Suizidprävention; in Sri Lanka und Südkorea sanken die Zahlen danach deutlich.",
        sourceIds: ["who-suicide", "mew-2017", "knipe-2017", "who-hhp", "gbd"],
      },
      {
        id: "pest-accidental",
        phase: "nutzung",
        label: "Unbeabsichtigte Vergiftungen bei der Anwendung",
        cause: "produktgefahr",
        contributing: ["arbeitsunfall"],
        perYear: { low: 7_000, best: 11_000, high: 15_000 },
        sourceIds: ["boedeker-2020"],
      },
      {
        id: "pest-chronic",
        phase: "nutzung",
        label: "Chronische Folgen (Krebs, Parkinson, Fehlbildungen)",
        cause: "umwelt",
        perYear: null,
        sourceIds: ["gbd"],
      },
    ],
    confidence: "niedrig",
    notes: [
      "Pestizide sind eine Stoffgruppe mit sehr unterschiedlicher Giftigkeit. Gefahren- und Sicherheitshinweise stehen bei den einzelnen Wirkstoffen (Tabelle „Einzelne Wirkstoffe“).",
      "Sri Lanka verbot zwischen 1995 und 2011 schrittweise die giftigsten Wirkstoffe. Die Suizidrate halbierte sich; Schätzungen gehen von rund 93.000 geretteten Leben bis 2015 aus.",
      "Die Giftgas-Katastrophe von Bhopal (1984) ereignete sich in einer Pestizidfabrik; sie ist hier nicht eingerechnet (siehe Globus).",
    ],
  },
]
