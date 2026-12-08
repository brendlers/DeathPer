import type { DeathEntry, GhsStatement, Hazards, Product, Range, Unit } from "./types"

/**
 * STARTDATEN – GROBE SCHÄTZWERTE, siehe Hinweis in products.ts.
 *
 * Einzelne Pestizid-Wirkstoffe. Keine Quelle schlüsselt die weltweiten Pestizidtoten
 * nach Wirkstoff auf. Die Werte sind redaktionelle Größenordnungen aus Länderstudien
 * (Sri Lanka, Indien, Südkorea, China, Mittelamerika) und dürfen nicht addiert werden:
 * Die Summe steht beim Produkt "Pestizide gesamt".
 *
 * Gefahrenhinweise: harmonisierte Einstufung nach CLP Anhang VI (abgerufen über
 * PubChem), H-Sätze im amtlichen deutschen Wortlaut. P-Sätze nach CLP Anhang IV.
 */

const GROUP_ID = "pestizide"
const T = 1_000 // kg

function tonnes(r: Range): Range {
  return { low: r.low * T, best: r.best * T, high: r.high * T }
}

const BASE_UNITS: Unit[] = [
  { id: "g", label: "Gramm Wirkstoff", factor: 0.001 },
  { id: "kg", label: "Kilogramm Wirkstoff", factor: 1 },
  { id: "t", label: "Tonne Wirkstoff", factor: 1_000 },
]

const SUICIDE_NOTE =
  "Überwiegend Suizide. Verbote hochgefährlicher Pestizide gehören zu den wirksamsten Maßnahmen der Suizidprävention."

// Häufige P-Sätze, amtlicher Wortlaut
const P = {
  p201: { code: "P201", text: "Vor Gebrauch besondere Anweisungen einholen." },
  p223: { code: "P223", text: "Keinen Kontakt mit Wasser zulassen." },
  p231_232: {
    code: "P231+P232",
    text: "Inhalt unter inertem Gas handhaben und aufbewahren. Vor Feuchtigkeit schützen.",
  },
  p260: { code: "P260", text: "Staub/Nebel nicht einatmen." },
  p261: { code: "P261", text: "Einatmen von Staub/Nebel vermeiden." },
  p262: {
    code: "P262",
    text: "Nicht in die Augen, auf die Haut oder auf die Kleidung gelangen lassen.",
  },
  p264: { code: "P264", text: "Nach Gebrauch Hände gründlich waschen." },
  p270: { code: "P270", text: "Bei Gebrauch nicht essen, trinken oder rauchen." },
  p272: {
    code: "P272",
    text: "Kontaminierte Arbeitskleidung nicht außerhalb des Arbeitsplatzes tragen.",
  },
  p273: { code: "P273", text: "Freisetzung in die Umwelt vermeiden." },
  p280: { code: "P280", text: "Schutzhandschuhe/Schutzkleidung/Augenschutz/Gesichtsschutz tragen." },
  p284: { code: "P284", text: "Atemschutz tragen." },
  p301_310: {
    code: "P301+P310",
    text: "BEI VERSCHLUCKEN: Sofort GIFTINFORMATIONSZENTRUM oder Arzt anrufen.",
  },
  p301_312: {
    code: "P301+P312",
    text: "BEI VERSCHLUCKEN: Bei Unwohlsein GIFTINFORMATIONSZENTRUM oder Arzt anrufen.",
  },
  p302_352: { code: "P302+P352", text: "BEI BERÜHRUNG MIT DER HAUT: Mit viel Wasser waschen." },
  p304_340: {
    code: "P304+P340",
    text: "BEI EINATMEN: Die Person an die frische Luft bringen und für ungehinderte Atmung sorgen.",
  },
  p305_351_338: {
    code: "P305+P351+P338",
    text: "BEI KONTAKT MIT DEN AUGEN: Einige Minuten lang behutsam mit Wasser spülen. Eventuell vorhandene Kontaktlinsen nach Möglichkeit entfernen. Weiter spülen.",
  },
  p308_313: {
    code: "P308+P313",
    text: "BEI Exposition oder falls betroffen: Ärztlichen Rat einholen/ärztliche Hilfe hinzuziehen.",
  },
  p310: { code: "P310", text: "Sofort GIFTINFORMATIONSZENTRUM oder Arzt anrufen." },
  p314: {
    code: "P314",
    text: "Bei Unwohlsein ärztlichen Rat einholen/ärztliche Hilfe hinzuziehen.",
  },
  p333_313: {
    code: "P333+P313",
    text: "Bei Hautreizung oder -ausschlag: Ärztlichen Rat einholen/ärztliche Hilfe hinzuziehen.",
  },
  p391: { code: "P391", text: "Verschüttete Mengen aufnehmen." },
  p402_404: {
    code: "P402+P404",
    text: "An einem trockenen Ort aufbewahren. In einem geschlossenen Behälter aufbewahren.",
  },
  p405: { code: "P405", text: "Unter Verschluss aufbewahren." },
  p501: { code: "P501", text: "Inhalt/Behälter einer zugelassenen Entsorgung zuführen." },
} satisfies Record<string, GhsStatement>

const HARMONISIERT = "Harmonisierte Einstufung nach CLP-Verordnung, Anhang VI"
const HAZARD_SOURCES = ["echa-cl", "pubchem", "gestis"]

function pestizid(opts: {
  id: string
  name: string
  art: "Herbizid" | "Insektizid" | "Fungizid" | "Begasungsmittel"
  tags?: string[]
  summary: string
  tonnes: Range
  extraUnits?: Unit[]
  deaths: DeathEntry[]
  hazards: Omit<Hazards, "sourceIds" | "basis"> & { basis?: string }
  notes?: string[]
}): Product {
  const giftig = opts.hazards.pictograms.includes("GHS06")
  return {
    id: opts.id,
    name: opts.name,
    category: "Pestizide",
    groupId: GROUP_ID,
    tags: [
      "Chemikalie",
      "Gefahrstoff",
      "Landwirtschaft",
      "Pestizid",
      opts.art,
      ...(giftig ? ["Giftig"] : []),
      ...(opts.tags ?? []),
    ],
    summary: opts.summary,
    baseUnit: "kg",
    annualVolume: tonnes(opts.tonnes),
    volumeLabel: "Weltweiter Einsatz, Wirkstoffmenge (grobe Schätzung)",
    volumeSourceIds: ["faostat"],
    units: [...BASE_UNITS, ...(opts.extraUnits ?? [])],
    defaultUnitId: "kg",
    deaths: opts.deaths,
    hazards: {
      ...opts.hazards,
      basis: opts.hazards.basis ?? HARMONISIERT,
      sourceIds: HAZARD_SOURCES,
    },
    confidence: "sehr-niedrig",
    notes: [
      "Keine Quelle schlüsselt Pestizidtote weltweit nach Wirkstoff auf. Die Zahlen sind redaktionelle Größenordnungen aus Länderstudien; die Summe aller Pestizide steht bei „Pestizide gesamt“.",
      ...(opts.notes ?? []),
    ],
  }
}

export const PESTICIDE_PRODUCTS: Product[] = [
  pestizid({
    id: "paraquat",
    name: "Paraquat",
    art: "Herbizid",
    tags: ["EU-verboten"],
    summary:
      "Paraquat ist ein Unkrautvernichter und eines der giftigsten Pestizide, die noch im Handel sind. In der EU ist er seit 2007 verboten, in China, Südkorea, Sri Lanka, Thailand und Brasilien inzwischen auch. In vielen Ländern ist er weiter erhältlich.",
    tonnes: { low: 80, best: 120, high: 180 },
    deaths: [
      {
        id: "pq-self",
        phase: "nutzung",
        label: "Vergiftungen",
        cause: "produktgefahr",
        perYear: { low: 2_000, best: 6_000, high: 15_000 },
        region: "Mittelamerika, Karibik, Süd- und Südostasien, Westafrika",
        note: `${SUICIDE_NOTE} Nach dem Verbot in Südkorea (2011/12) ging die Zahl der Pestizidsuizide dort fast um die Hälfte zurück.`,
        sourceIds: ["mew-2017", "who-hhp"],
      },
      {
        id: "pq-work",
        phase: "nutzung",
        label: "Vergiftungen beim Spritzen und durch Verwechslung",
        cause: "produktgefahr",
        contributing: ["arbeitsunfall"],
        perYear: { low: 50, best: 300, high: 1_000 },
        sourceIds: ["boedeker-2020"],
      },
      {
        id: "pq-parkinson",
        phase: "nutzung",
        label: "Verdacht auf Parkinson bei Langzeitexposition",
        cause: "umwelt",
        perYear: null,
        note: "In den USA laufen Tausende Klagen von Landwirten; der Zusammenhang ist wissenschaftlich umstritten.",
        sourceIds: ["epa-pesticides"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS06", "GHS08", "GHS09"],
      h: [
        { code: "H301", text: "Giftig bei Verschlucken." },
        { code: "H311", text: "Giftig bei Hautkontakt." },
        { code: "H330", text: "Lebensgefahr bei Einatmen." },
        { code: "H315", text: "Verursacht Hautreizungen." },
        { code: "H319", text: "Verursacht schwere Augenreizung." },
        { code: "H335", text: "Kann die Atemwege reizen." },
        {
          code: "H372",
          text: "Schädigt die Organe (Lunge) bei längerer oder wiederholter Exposition durch Einatmen.",
        },
        { code: "H400", text: "Sehr giftig für Wasserorganismen." },
        { code: "H410", text: "Sehr giftig für Wasserorganismen mit langfristiger Wirkung." },
      ],
      p: [
        P.p260,
        P.p264,
        P.p270,
        P.p273,
        P.p280,
        P.p284,
        P.p301_310,
        P.p304_340,
        P.p305_351_338,
        P.p391,
        P.p405,
        P.p501,
      ],
      basis: `Paraquat-dichlorid. ${HARMONISIERT}`,
    },
    notes: [
      "Hersteller mischen Paraquat Brechmittel, Farbstoff und Geruchsstoffe bei, um Verwechslungen zu verhindern.",
    ],
  }),

  pestizid({
    id: "glyphosat",
    name: "Glyphosat",
    art: "Herbizid",
    summary:
      "Glyphosat ist das meistverwendete Pestizid der Welt, vor allem auf gentechnisch verändertem Soja und Mais in Nord- und Südamerika. Akut ist es deutlich weniger giftig als ältere Mittel. Ob es Krebs verursacht, ist seit Jahren umstritten.",
    tonnes: { low: 750, best: 850, high: 1_000 },
    extraUnits: [
      { id: "ha", label: "Hektar Acker, eine Spritzung (≈ 1,5 kg)", factor: 1.5 },
    ],
    deaths: [
      {
        id: "gly-self",
        phase: "nutzung",
        label: "Vergiftungen mit Fertigmitteln",
        cause: "produktgefahr",
        perYear: { low: 200, best: 800, high: 2_500 },
        region: "Süd- und Südostasien, Lateinamerika",
        note: `${SUICIDE_NOTE} Bei Vergiftungen tragen oft die beigemischten Netzmittel zur Giftigkeit bei.`,
        sourceIds: ["mew-2017"],
      },
      {
        id: "gly-cancer",
        phase: "nutzung",
        label: "Krebsverdacht (Non-Hodgkin-Lymphom)",
        cause: "umwelt",
        perYear: null,
        note: "Die IARC stufte Glyphosat 2015 als „wahrscheinlich krebserregend“ ein; ECHA und EFSA sehen keine ausreichenden Belege.",
        sourceIds: ["iarc-glyphosate", "echa-cl"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS05", "GHS09"],
      h: [
        { code: "H318", text: "Verursacht schwere Augenschäden." },
        { code: "H411", text: "Giftig für Wasserorganismen, mit langfristiger Wirkung." },
      ],
      p: [P.p264, P.p273, P.p280, P.p305_351_338, P.p310, P.p391, P.p501],
    },
    notes: ["In der EU ist Glyphosat bis 2033 zugelassen; einzelne Länder schränken die Anwendung ein."],
  }),

  pestizid({
    id: "chlorpyrifos",
    name: "Chlorpyrifos",
    art: "Insektizid",
    tags: ["EU-verboten", "Organophosphat"],
    summary:
      "Chlorpyrifos ist ein Insektizid aus der Gruppe der Organophosphate, die chemisch mit Nervenkampfstoffen verwandt sind. Wegen Schäden an der Gehirnentwicklung von Kindern ist es in der EU seit 2020 nicht mehr zugelassen; 2025 wurde es in das Stockholmer Übereinkommen über langlebige Schadstoffe aufgenommen.",
    tonnes: { low: 25, best: 40, high: 60 },
    deaths: [
      {
        id: "cpf-self",
        phase: "nutzung",
        label: "Vergiftungen",
        cause: "produktgefahr",
        perYear: { low: 1_000, best: 3_000, high: 8_000 },
        region: "Indien, Südostasien, Afrika",
        note: SUICIDE_NOTE,
        sourceIds: ["mew-2017", "who-hhp"],
      },
      {
        id: "cpf-work",
        phase: "nutzung",
        label: "Vergiftungen beim Spritzen",
        cause: "produktgefahr",
        contributing: ["arbeitsunfall"],
        perYear: { low: 100, best: 500, high: 1_500 },
        sourceIds: ["boedeker-2020"],
      },
      {
        id: "cpf-neuro",
        phase: "nutzung",
        label: "Entwicklungsstörungen des Gehirns bei Kindern",
        cause: "umwelt",
        perYear: null,
        sourceIds: ["eu-pesticides-db", "pops"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS06", "GHS09"],
      h: [
        { code: "H301", text: "Giftig bei Verschlucken." },
        { code: "H400", text: "Sehr giftig für Wasserorganismen." },
        { code: "H410", text: "Sehr giftig für Wasserorganismen mit langfristiger Wirkung." },
      ],
      p: [P.p264, P.p270, P.p273, P.p301_310, P.p391, P.p405, P.p501],
    },
  }),

  pestizid({
    id: "monocrotophos",
    name: "Monocrotophos",
    art: "Insektizid",
    tags: ["EU-verboten", "Organophosphat"],
    summary:
      "Monocrotophos ist ein hochgiftiges Organophosphat (WHO-Klasse Ib), das in vielen Ländern verboten ist, in Teilen Asiens aber noch verkauft wird. 2013 starben im indischen Bundesstaat Bihar 23 Schulkinder an einem Mittagessen, das mit Monocrotophos verunreinigt war.",
    tonnes: { low: 5, best: 10, high: 20 },
    deaths: [
      {
        id: "mcp-self",
        phase: "nutzung",
        label: "Vergiftungen",
        cause: "produktgefahr",
        perYear: { low: 1_000, best: 4_000, high: 10_000 },
        region: "Indien, Südostasien",
        note: SUICIDE_NOTE,
        sourceIds: ["mew-2017", "who-hhp"],
      },
      {
        id: "mcp-accident",
        phase: "nutzung",
        label: "Unbeabsichtigte Vergiftungen (Anwendung, verunreinigte Lebensmittel)",
        cause: "produktgefahr",
        contributing: ["arbeitsunfall"],
        perYear: { low: 50, best: 300, high: 1_000 },
        sourceIds: ["boedeker-2020"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS06", "GHS08", "GHS09"],
      h: [
        { code: "H300", text: "Lebensgefahr bei Verschlucken." },
        { code: "H311", text: "Giftig bei Hautkontakt." },
        { code: "H330", text: "Lebensgefahr bei Einatmen." },
        { code: "H341", text: "Kann vermutlich genetische Defekte verursachen." },
        { code: "H400", text: "Sehr giftig für Wasserorganismen." },
        { code: "H410", text: "Sehr giftig für Wasserorganismen mit langfristiger Wirkung." },
      ],
      p: [
        P.p201,
        P.p260,
        P.p262,
        P.p270,
        P.p273,
        P.p280,
        P.p284,
        P.p301_310,
        P.p302_352,
        P.p304_340,
        P.p391,
        P.p405,
        P.p501,
      ],
    },
  }),

  pestizid({
    id: "aluminiumphosphid",
    name: "Aluminiumphosphid",
    art: "Begasungsmittel",
    tags: ["Gas"],
    summary:
      "Aluminiumphosphid wird in Getreidelagern und Schiffsladeräumen gegen Schädlinge eingesetzt. Mit Feuchtigkeit setzt es das sehr giftige Gas Phosphin frei. In Nordindien, Iran und Pakistan ist es eine der häufigsten Ursachen tödlicher Vergiftungen; in Wohnungen ausgelegte Tabletten haben schon ganze Familien getötet.",
    tonnes: { low: 10, best: 20, high: 40 },
    deaths: [
      {
        id: "alp-self",
        phase: "nutzung",
        label: "Vergiftungen",
        cause: "produktgefahr",
        perYear: { low: 3_000, best: 8_000, high: 20_000 },
        region: "Nordindien, Iran, Pakistan, Nepal, Nordafrika",
        note: SUICIDE_NOTE,
        sourceIds: ["mew-2017", "who-hhp"],
      },
      {
        id: "alp-gas",
        phase: "nutzung",
        label: "Gasvergiftungen nach Begasung (Wohnungen, Lager, Schiffe)",
        cause: "produktgefahr",
        contributing: ["arbeitsunfall"],
        perYear: { low: 50, best: 200, high: 800 },
        sourceIds: ["boedeker-2020"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS02", "GHS06", "GHS09"],
      h: [
        {
          code: "H260",
          text: "In Berührung mit Wasser entstehen entzündbare Gase, die sich spontan entzünden können.",
        },
        { code: "H300", text: "Lebensgefahr bei Verschlucken." },
        { code: "H311", text: "Giftig bei Hautkontakt." },
        { code: "H330", text: "Lebensgefahr bei Einatmen." },
        { code: "H400", text: "Sehr giftig für Wasserorganismen." },
      ],
      p: [
        P.p223,
        P.p231_232,
        P.p260,
        P.p262,
        P.p270,
        P.p273,
        P.p280,
        P.p284,
        P.p301_310,
        P.p304_340,
        P.p402_404,
        P.p405,
        P.p501,
      ],
    },
    notes: [
      "In der EU ist Aluminiumphosphid nur für geschulte Fachleute zur Begasung zugelassen.",
    ],
  }),

  pestizid({
    id: "carbofuran",
    name: "Carbofuran",
    art: "Insektizid",
    tags: ["EU-verboten", "Wildtiere"],
    summary:
      "Carbofuran ist ein hochgiftiges Carbamat-Insektizid, in der EU seit 2008 nicht mehr zugelassen. Traurige Bekanntheit erlangte es in Ostafrika: Hirten vergiften damit Kadaver, um Löwen zu töten, und an den Ködern sterben auch Geier und andere Aasfresser.",
    tonnes: { low: 5, best: 10, high: 20 },
    deaths: [
      {
        id: "cbf-self",
        phase: "nutzung",
        label: "Vergiftungen",
        cause: "produktgefahr",
        perYear: { low: 200, best: 800, high: 3_000 },
        region: "Süd- und Südostasien, Ostafrika, Lateinamerika",
        note: SUICIDE_NOTE,
        sourceIds: ["mew-2017"],
      },
      {
        id: "cbf-work",
        phase: "nutzung",
        label: "Vergiftungen bei der Anwendung",
        cause: "produktgefahr",
        contributing: ["arbeitsunfall"],
        perYear: { low: 20, best: 100, high: 400 },
        sourceIds: ["boedeker-2020"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS06", "GHS09"],
      h: [
        { code: "H300", text: "Lebensgefahr bei Verschlucken." },
        { code: "H330", text: "Lebensgefahr bei Einatmen." },
        { code: "H400", text: "Sehr giftig für Wasserorganismen." },
        { code: "H410", text: "Sehr giftig für Wasserorganismen mit langfristiger Wirkung." },
      ],
      p: [P.p260, P.p264, P.p270, P.p273, P.p284, P.p301_310, P.p304_340, P.p391, P.p405, P.p501],
    },
  }),

  pestizid({
    id: "24d",
    name: "2,4-D",
    art: "Herbizid",
    summary:
      "2,4-D ist eines der ältesten Herbizide (seit 1946) und nach Glyphosat eines der meistverwendeten, besonders in Brasilien, Argentinien und den USA. Es war zur Hälfte Bestandteil des Entlaubungsmittels Agent Orange im Vietnamkrieg.",
    tonnes: { low: 100, best: 150, high: 200 },
    deaths: [
      {
        id: "24d-self",
        phase: "nutzung",
        label: "Vergiftungen",
        cause: "produktgefahr",
        perYear: { low: 50, best: 300, high: 1_000 },
        region: "Süd- und Südostasien, Lateinamerika",
        note: SUICIDE_NOTE,
        sourceIds: ["mew-2017"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS05", "GHS07"],
      h: [
        { code: "H302", text: "Gesundheitsschädlich bei Verschlucken." },
        { code: "H317", text: "Kann allergische Hautreaktionen verursachen." },
        { code: "H318", text: "Verursacht schwere Augenschäden." },
        { code: "H335", text: "Kann die Atemwege reizen." },
        { code: "H412", text: "Schädlich für Wasserorganismen, mit langfristiger Wirkung." },
      ],
      p: [
        P.p261,
        P.p270,
        P.p272,
        P.p273,
        P.p280,
        P.p301_312,
        P.p302_352,
        P.p305_351_338,
        P.p310,
        P.p501,
      ],
    },
    notes: [
      "Die Dioxin-Schäden durch Agent Orange stammen von Verunreinigungen im zweiten Bestandteil 2,4,5-T, nicht vom 2,4-D. Sie sind hier nicht eingerechnet.",
    ],
  }),

  pestizid({
    id: "atrazin",
    name: "Atrazin",
    art: "Herbizid",
    tags: ["EU-verboten", "Grundwasser"],
    summary:
      "Atrazin ist nach Glyphosat das meistverwendete Herbizid in den USA, vor allem im Maisanbau. In der EU ist es seit 2004 verboten, weil es ins Grundwasser gelangt; Abbauprodukte finden sich dort bis heute. Akute Todesfälle sind selten.",
    tonnes: { low: 60, best: 90, high: 130 },
    deaths: [
      {
        id: "atr-acute",
        phase: "nutzung",
        label: "Akute Vergiftungen",
        cause: "produktgefahr",
        perYear: null,
        note: "Selten; nicht gesondert erfasst.",
        sourceIds: ["boedeker-2020"],
      },
      {
        id: "atr-chronic",
        phase: "nutzung",
        label: "Hormonelle Wirkung und Trinkwasserbelastung",
        cause: "umwelt",
        perYear: null,
        note: "Wirkung auf den Hormonhaushalt von Amphibien ist belegt, für Menschen umstritten.",
        sourceIds: ["epa-pesticides"],
      },
    ],
    hazards: {
      signalWord: "Achtung",
      pictograms: ["GHS07", "GHS08", "GHS09"],
      h: [
        { code: "H317", text: "Kann allergische Hautreaktionen verursachen." },
        {
          code: "H373",
          text: "Kann die Organe schädigen bei längerer oder wiederholter Exposition.",
        },
        { code: "H400", text: "Sehr giftig für Wasserorganismen." },
        { code: "H410", text: "Sehr giftig für Wasserorganismen mit langfristiger Wirkung." },
      ],
      p: [P.p260, P.p272, P.p273, P.p280, P.p302_352, P.p314, P.p333_313, P.p391, P.p501],
    },
  }),

  pestizid({
    id: "mancozeb",
    name: "Mancozeb",
    art: "Fungizid",
    tags: ["EU-verboten"],
    summary:
      "Mancozeb ist eines der meistverwendeten Fungizide der Welt, gegen Pilzbefall bei Kartoffeln, Bananen, Wein und Soja. Die EU hat die Zulassung 2021 nicht verlängert, weil es das ungeborene Kind schädigen kann. In Brasilien und Indien gehört es zu den meistverkauften Wirkstoffen.",
    tonnes: { low: 120, best: 180, high: 250 },
    deaths: [
      {
        id: "mcz-chronic",
        phase: "nutzung",
        label: "Fortpflanzungs- und Schilddrüsenschäden bei Anwendern",
        cause: "umwelt",
        perYear: null,
        note: "Akute Todesfälle sind selten; Langzeitfolgen sind nicht beziffert.",
        sourceIds: ["eu-pesticides-db"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS07", "GHS08", "GHS09"],
      h: [
        { code: "H317", text: "Kann allergische Hautreaktionen verursachen." },
        { code: "H351", text: "Kann vermutlich Krebs erzeugen." },
        { code: "H360D", text: "Kann das Kind im Mutterleib schädigen." },
        {
          code: "H373",
          text: "Kann die Organe schädigen bei längerer oder wiederholter Exposition.",
        },
        { code: "H400", text: "Sehr giftig für Wasserorganismen." },
        { code: "H410", text: "Sehr giftig für Wasserorganismen mit langfristiger Wirkung." },
      ],
      p: [
        P.p201,
        P.p260,
        P.p272,
        P.p273,
        P.p280,
        P.p302_352,
        P.p308_313,
        P.p333_313,
        P.p391,
        P.p405,
        P.p501,
      ],
    },
  }),
]
