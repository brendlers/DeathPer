import type { Product } from "./types"

/**
 * STARTDATEN – GROBE SCHÄTZWERTE, siehe Hinweis in products.ts.
 *
 * Silber und Seltene Erden. Die Abbaugebiete stehen in mines.ts und auf dem Globus
 * (Ebene „Rohstoffe“).
 */

const T = 1_000 // kg

export const MINING_PRODUCTS: Product[] = [
  {
    id: "silber",
    name: "Silber",
    category: "Rohstoffe",
    tags: ["Bergbau", "Edelmetall", "Elektronik", "Energiewende", "Kleinbergbau"],
    summary:
      "Rund 70 % des Silbers fallen als Nebenprodukt in Kupfer-, Blei-, Zink- und Goldminen an. Größter Produzent ist Mexiko, wo Kartelle in den Bergbauregionen kämpfen. In Boliviens Cerro Rico arbeiten Bergleute wie vor Jahrhunderten mit Hammer und Dynamit.",
    baseUnit: "kg",
    annualVolume: { low: 25_000 * T, best: 26_000 * T, high: 26_500 * T },
    volumeLabel: "Weltweite Minenproduktion (2025, ≈ 830–850 Mio. Unzen)",
    volumeSourceIds: ["usgs-mcs", "silver-institute"],
    units: [
      { id: "g", label: "Gramm", factor: 0.001 },
      { id: "oz", label: "Feinunze / Silbermünze", factor: 0.0311035, note: "1 oz = 31,1 g" },
      { id: "spoon", label: "Silberlöffel (≈ 50 g)", factor: 0.05 },
      { id: "solar", label: "Solarmodul 400 W (≈ 4 g)", factor: 0.004, note: "Silberpaste der Zellkontakte, Stand 2024; sinkt mit neuer Technik" },
      { id: "kg", label: "Kilogramm", factor: 1 },
    ],
    defaultUnitId: "oz",
    deaths: [
      {
        id: "ag-potosi",
        phase: "beschaffung",
        label: "Unfälle in Bergbaukooperativen in Bolivien (Cerro Rico, Potosí)",
        cause: "arbeitsunfall",
        perYear: { low: 50, best: 100, high: 130 },
        region: "Bolivien",
        note: "Die Ombudsstelle zählte 2025 im Departamento Potosí 123 tote Bergleute (2022: 77); nicht alle im Silberbergbau.",
        sourceIds: ["afp-potosi"],
      },
      {
        id: "ag-industrial",
        phase: "beschaffung",
        label: "Unfälle in Großminen mit Silber als Haupt- oder Nebenprodukt",
        cause: "arbeitsunfall",
        perYear: { low: 30, best: 100, high: 300 },
        region: "Mexiko, Peru, China, Polen, Russland, Australien",
        note: "Grobe Größenordnung; bei Nebenprodukt-Silber müssten die Toten auf mehrere Metalle aufgeteilt werden.",
        sourceIds: ["ilostat", "silver-institute"],
      },
      {
        id: "ag-crime",
        phase: "beschaffung",
        label: "Kartellgewalt in Bergbauregionen (Zacatecas, Guerrero)",
        cause: "kriminalitaet",
        perYear: null,
        note: "Entführungen von Bergleuten und Überfälle auf Transporte sind belegt; welcher Anteil der Morde mit Silber zu tun hat, ist nicht bezifferbar.",
        sourceIds: ["insight-crime", "inegi"],
      },
      {
        id: "ag-silicosis",
        phase: "beschaffung",
        label: "Silikose und Bleibelastung",
        cause: "umwelt",
        perYear: null,
        note: "Im Cerro Rico erkranken fast alle Bergleute an Silikose; Hütten wie in Torreón (Mexiko) belasten Kinder mit Blei.",
        sourceIds: ["afp-potosi", "gbd"],
      },
    ],
    confidence: "sehr-niedrig",
    notes: [
      "Silber ist überwiegend ein Nebenprodukt. Ein Teil der Bergbautoten in Kupfer-, Zink- und Goldminen ließe sich anteilig dem Silber zurechnen; das ist hier nicht geschehen, um Doppelzählungen mit Gold zu vermeiden.",
      "Die Solarindustrie verbraucht inzwischen rund ein Sechstel des Silbers; sie ist der Hauptgrund für den steigenden Bedarf.",
    ],
  },

  {
    id: "seltene-erden",
    name: "Seltene Erden",
    category: "Rohstoffe",
    tags: ["Bergbau", "Elektronik", "Energiewende", "Konfliktrohstoff", "Kleinbergbau"],
    summary:
      "17 Metalle, ohne die es keine starken Dauermagnete für E-Autos, Windräder, Drohnen und Raketen gäbe. China fördert rund 70 % und trennt und verarbeitet fast alles. Die Kosten tragen Menschen in Baotou, in Südchina und in Myanmars Bürgerkriegsgebiet Kachin.",
    baseUnit: "kg",
    annualVolume: { low: 360_000 * T, best: 390_000 * T, high: 420_000 * T },
    volumeLabel: "Weltweite Minenproduktion (2025, als Oxid gerechnet)",
    volumeSourceIds: ["usgs-mcs", "iea-minerals"],
    units: [
      { id: "kg", label: "Kilogramm", factor: 1 },
      {
        id: "ev",
        label: "Magnete eines E-Auto-Motors (≈ 0,5 kg)",
        factor: 0.5,
        note: "Neodym-Magnete von 1–2 kg, davon rund ein Drittel Seltene Erden",
      },
      {
        id: "wind",
        label: "Windrad 5 MW mit Direktantrieb (≈ 1 t)",
        factor: 1_000,
        note: "Getriebe-Windräder brauchen deutlich weniger",
      },
      { id: "t", label: "Tonne", factor: 1_000 },
    ],
    defaultUnitId: "ev",
    deaths: [
      {
        id: "ree-myanmar",
        phase: "beschaffung",
        label: "Erdrutsche und Unfälle in illegalen Minen (Kachin, Shan)",
        cause: "arbeitsunfall",
        contributing: ["kriminalitaet"],
        perYear: null,
        region: "Myanmar",
        note: "Erdrutsche an ausgelaugten Hängen sind dokumentiert; Opferzahlen werden in den Milizgebieten nicht erfasst.",
        sourceIds: ["gw-myanmar-ree"],
      },
      {
        id: "ree-conflict",
        phase: "beschaffung",
        label: "Bürgerkrieg um Minengebiete in Myanmar",
        cause: "gewalt",
        perYear: null,
        region: "Myanmar (Kachin)",
        note: "Milizen und die Kachin-Unabhängigkeitsarmee finanzieren sich über den Abbau; welcher Anteil der Kriegstoten damit zusammenhängt, ist unbekannt.",
        sourceIds: ["gw-myanmar-ree", "acled"],
      },
      {
        id: "ree-pollution",
        phase: "beschaffung",
        label: "Giftige und radioaktive Rückstände",
        cause: "umwelt",
        perYear: null,
        region: "China (Baotou, Jiangxi), Malaysia (Bukit Merah)",
        note: "Säuren, Schwermetalle, Thorium und Ammonium belasten Wasser und Böden; Gesundheitsfolgen sind belegt, Todesfälle nicht seriös bezifferbar.",
        sourceIds: ["iea-minerals", "iaea"],
      },
    ],
    confidence: "sehr-niedrig",
    notes: [
      "Für Seltene Erden gibt es keine belastbaren Opferzahlen. Die Toten sind bekannt, aber nicht gezählt; der Rechner zeigt deshalb keinen Wert.",
      "Fördermenge laut USGS einschließlich der Lieferungen aus Myanmar, die zum Teil aus illegalem Abbau stammen.",
    ],
  },
]
