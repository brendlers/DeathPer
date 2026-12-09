import type { Confidence, Range } from "./types"

/**
 * Krankheitserreger: die tödlichsten und die am weitesten verbreiteten Viren, Bakterien,
 * Pilze, Parasiten und Prionen – mit Toten pro Jahr, regionaler Aufschlüsselung,
 * Übertragungsweg, Basisreproduktionszahl, Letalität und Risikogruppe.
 *
 * STARTDATEN – Größenordnungen aus WHO-Faktenblättern, UNAIDS, den Global-Burden-of-Disease-
 * Schätzungen und einzelnen Fachstudien. Die regionalen Anteile sind gerundet; wo keine Quelle
 * eine Aufteilung liefert, steht `share: null`. Vor Veröffentlichung Zeile für Zeile prüfen.
 *
 * Bewusst NICHT enthalten: minimale Infektionsdosis (ID50), Anzucht, Anreicherung,
 * Übertragbarkeit durch gezielte Freisetzung. Das ist bei Erregern das Gegenstück zur
 * tödlichen Dosis bei Giftstoffen, die dieses Projekt ebenfalls weglässt (siehe HANDOVER.md).
 * Der Übertragungsweg und die Basisreproduktionszahl beantworten die Frage „wie leicht
 * überträgt sich das?“ ohne diese Angaben.
 */

export type PathogenKind = "virus" | "bakterium" | "pilz" | "parasit" | "prion"

export type TransmissionId =
  | "aerosol"
  | "troepfchen"
  | "kontakt"
  | "wasser-nahrung"
  | "vektor"
  | "blut"
  | "sexuell"
  | "mutter-kind"
  | "tier"
  | "umwelt"

/** Wie weit der Erreger verbreitet ist. */
export type PathogenSpread = "weltweit" | "regional" | "ausbrueche" | "ausgerottet"

export const KIND_META: Record<PathogenKind, { label: string; plural: string; description: string }> = {
  virus: {
    label: "Virus",
    plural: "Viren",
    description: "Vermehrt sich nur in fremden Zellen; keine Antibiotika wirksam",
  },
  bakterium: {
    label: "Bakterium",
    plural: "Bakterien",
    description: "Eigenständige Zelle; behandelbar mit Antibiotika, solange sie wirken",
  },
  pilz: {
    label: "Pilz",
    plural: "Pilze",
    description: "Befällt vor allem Menschen mit geschwächtem Immunsystem; wenige Wirkstoffe",
  },
  parasit: {
    label: "Parasit",
    plural: "Parasiten",
    description: "Ein- oder mehrzelliger Organismus, meist über Mücken oder Wasser übertragen",
  },
  prion: {
    label: "Prion",
    plural: "Prionen",
    description: "Fehlgefaltetes Eiweiß ohne Erbgut; keine Behandlung, immer tödlich",
  },
}

export const TRANSMISSION_META: Record<TransmissionId, { label: string; description: string }> = {
  aerosol: {
    label: "Aerosol (Luft)",
    description: "Schwebt in feinen Tröpfchen länger in der Luft, auch über größere Entfernung",
  },
  troepfchen: {
    label: "Tröpfchen",
    description: "Husten, Niesen und Sprechen auf kurze Entfernung",
  },
  kontakt: {
    label: "Kontakt",
    description: "Direkter Körperkontakt, Körperflüssigkeiten oder verunreinigte Flächen",
  },
  "wasser-nahrung": {
    label: "Wasser & Nahrung",
    description: "Verunreinigtes Trinkwasser, Lebensmittel, fehlende Abwasserentsorgung",
  },
  vektor: {
    label: "Überträger (Vektor)",
    description: "Mücken, Zecken, Wanzen oder Schnecken geben den Erreger weiter",
  },
  blut: {
    label: "Blut & Instrumente",
    description: "Transfusionen, unsterile Spritzen und Instrumente, Nadelstichverletzungen",
  },
  sexuell: { label: "Sexuell", description: "Ungeschützter Geschlechtsverkehr" },
  "mutter-kind": {
    label: "Mutter zu Kind",
    description: "Während Schwangerschaft, Geburt oder Stillzeit",
  },
  tier: {
    label: "Tier zu Mensch",
    description: "Biss, Schlachtung, Rohmilch, Felle oder Kontakt mit Ausscheidungen",
  },
  umwelt: {
    label: "Umwelt",
    description: "Sporen oder Keime aus Boden, Staub, Kompost und Wasser; nicht von Mensch zu Mensch",
  },
}

export const SPREAD_LABEL: Record<PathogenSpread, string> = {
  weltweit: "weltweit verbreitet",
  regional: "regional begrenzt",
  ausbrueche: "einzelne Ausbrüche",
  ausgerottet: "ausgerottet",
}

/**
 * Risikogruppen 1–4 nach Biostoffverordnung und den Technischen Regeln für Biologische
 * Arbeitsstoffe (TRBA 460/462/464/466). Dieselbe Rolle wie die CLP-Einstufung bei Gefahrstoffen:
 * eine amtliche Einordnung, wie gefährlich der Umgang im Labor ist.
 */
export const RISK_GROUP_META: Record<2 | 3 | 4, { label: string; description: string }> = {
  2: {
    label: "Risikogruppe 2",
    description:
      "Kann eine Krankheit auslösen und für Beschäftigte eine Gefahr sein; eine Verbreitung in der Bevölkerung ist unwahrscheinlich, Vorbeugung oder Behandlung ist normalerweise möglich.",
  },
  3: {
    label: "Risikogruppe 3",
    description:
      "Kann eine schwere Krankheit auslösen und eine ernste Gefahr für Beschäftigte sein; eine Verbreitung in der Bevölkerung ist möglich, Vorbeugung oder Behandlung ist normalerweise möglich.",
  },
  4: {
    label: "Risikogruppe 4",
    description:
      "Löst eine schwere Krankheit aus und ist eine ernste Gefahr für Beschäftigte; die Verbreitung in der Bevölkerung ist möglicherweise groß, und normalerweise gibt es keine Vorbeugung oder Behandlung. Arbeiten nur in einem Labor der höchsten Sicherheitsstufe.",
  },
}

export interface PathogenRegion {
  /** WHO-Region oder benannte Region */
  name: string
  /** Anteil an den weltweiten Toten, 0–1; null = keine Aufteilung bekannt */
  share: number | null
  /** Tote pro Jahr, wenn eine Quelle sie direkt berichtet */
  deathsPerYear?: Range | null
  note?: string
}

export interface Pathogen {
  id: string
  /** Name, unter dem der Erreger oder die Krankheit bekannt ist */
  name: string
  aliases?: string[]
  kind: PathogenKind
  /** Wissenschaftlicher Name des Erregers */
  agent: string
  /** Krankheit, die er auslöst */
  disease: string
  spread: PathogenSpread
  summary: string
  /** Tote pro Jahr weltweit; null = bekannt, aber nicht sinnvoll als Jahreswert */
  deathsPerYear: Range | null
  /** Bezugsjahr oder Zeitraum der Todeszahl */
  deathsYear: string
  deathsNote?: string
  regions: PathogenRegion[]
  transmission: TransmissionId[]
  /** Wie die Übertragung praktisch abläuft, ein bis zwei Sätze */
  transmissionNote: string
  /**
   * Basisreproduktionszahl: wie viele Menschen ein Infizierter in einer Bevölkerung ohne
   * Schutz ansteckt. Unter 1 erlischt eine Kette von selbst.
   */
  r0?: { low: number; high: number }
  r0Note?: string
  /** Letalität in Prozent der Erkrankten */
  cfr?: { low: number; high: number }
  cfrNote?: string
  /** Zeit von Ansteckung bis Krankheitsbeginn */
  incubation: string
  /** Zeitraum, in dem ein Erkrankter ansteckend ist */
  contagious?: string
  /** Wo der Erreger zwischen Infektionen überdauert */
  reservoir: string
  vaccine: string
  treatment: string
  prevention: string[]
  riskGroup?: 2 | 3 | 4
  riskGroupNote?: string
  /** Meldepflicht nach Infektionsschutzgesetz in Deutschland */
  notifiable?: boolean
  /** Krebsarten, die der Erreger verursacht */
  cancers?: string[]
  /** Bekannte Ausbrüche und Epidemien mit Jahr und Opferzahl */
  outbreaks?: string[]
  /** Verwandte Erreger in dieser Sammlung */
  relatedIds?: string[]
  hotspotIds?: string[]
  /** Tierarten in `animals.ts`, die als Überträger auftauchen */
  animalIds?: string[]
  confidence: Confidence
  sourceIds: string[]
}

const rng = (low: number, best: number, high: number): Range => ({ low, best, high })

export const PATHOGENS: Pathogen[] = [
  // ───────────── Bakterien ─────────────
  {
    id: "tuberkulose",
    name: "Tuberkulose",
    aliases: ["Tbc", "Schwindsucht"],
    kind: "bakterium",
    agent: "Mycobacterium tuberculosis",
    disease: "Tuberkulose, meist der Lunge",
    spread: "weltweit",
    summary:
      "Nach zwei Jahren, in denen Covid-19 vorne lag, ist die Tuberkulose wieder die Infektionskrankheit, die weltweit am meisten Menschen tötet. Rund ein Viertel der Menschheit trägt den Erreger in sich; bei etwa 5 bis 10 Prozent bricht die Krankheit im Laufe des Lebens aus. Resistente Formen sind nur mit langen, nebenwirkungsreichen Therapien behandelbar.",
    deathsPerYear: rng(1_090_000, 1_250_000, 1_410_000),
    deathsYear: "2023",
    deathsNote:
      "Darin rund 161.000 Tote, die zugleich HIV-positiv waren. 2023 wurden 8,2 Millionen Neuerkrankungen gemeldet, der höchste Wert seit Beginn der WHO-Erfassung 1995.",
    regions: [
      { name: "Südostasien", share: 0.45, note: "Indien allein rund ein Viertel aller Fälle weltweit" },
      { name: "Afrika", share: 0.24, note: "Höchste Zahl an Tuberkulosetoten mit HIV-Koinfektion" },
      { name: "Westpazifik", share: 0.15 },
      { name: "Östliches Mittelmeer", share: 0.09 },
      { name: "Amerika", share: 0.04 },
      { name: "Europa", share: 0.03, note: "Schwerpunkt Osteuropa und Zentralasien, dort viele resistente Formen" },
    ],
    transmission: ["aerosol"],
    transmissionNote:
      "Ein Mensch mit offener Lungentuberkulose stößt beim Husten, Sprechen und Singen Erreger aus, die in feinen Tröpfchen stundenlang in der Luft schweben. Angesteckt wird vor allem, wer lange in schlecht gelüfteten Räumen mit Erkrankten zusammen ist: Haushalt, Gefängnis, Bergwerk, Unterkunft.",
    r0: { low: 1, high: 4 },
    r0Note:
      "Stark von den Lebensumständen abhängig: In überfüllten, schlecht belüfteten Räumen stecken Einzelne über zehn Menschen an, in gut gelüfteten Wohnungen kaum jemanden.",
    cfr: { low: 4, high: 50 },
    cfrNote:
      "Mit vollständiger Therapie sterben etwa 4 bis 15 Prozent der Erkrankten, ohne Behandlung etwa die Hälfte. Bei mehrfach resistenter Tuberkulose liegt die Heilungsrate auch mit Therapie nur um 60 bis 70 Prozent.",
    incubation:
      "Wochen bis Jahrzehnte. Die Infektion kann ein Leben lang schlummern und erst bei geschwächtem Immunsystem ausbrechen.",
    contagious:
      "Solange die Lunge Erreger ausstößt; unter wirksamer Therapie meist nach zwei bis drei Wochen nicht mehr.",
    reservoir: "Der Mensch; selten Rinder (Mycobacterium bovis über Rohmilch).",
    vaccine:
      "BCG, seit 1921. Schützt Kleinkinder gut vor schweren Verläufen, Erwachsene kaum vor Lungentuberkulose. Neue Impfstoffe sind in Studien.",
    treatment:
      "Kombination mehrerer Antibiotika über mindestens sechs Monate; bei Resistenzen länger und mit schlechteren Aussichten.",
    prevention: [
      "Erkrankte früh finden und vollständig behandeln, damit Infektionsketten abbrechen",
      "Lüften und kleinere Belegungszahlen in Gefängnissen, Unterkünften und Minen",
      "Vorbeugende Therapie für Kontaktpersonen und Menschen mit HIV",
      "Silikose aus dem Bergbau erhöht das Risiko stark – Staubschutz wirkt auch gegen Tuberkulose",
    ],
    riskGroup: 3,
    notifiable: true,
    relatedIds: ["hiv"],
    confidence: "mittel",
    sourceIds: ["who-tb", "gbd"],
  },
  {
    id: "pneumokokken",
    name: "Pneumokokken",
    kind: "bakterium",
    agent: "Streptococcus pneumoniae",
    disease: "Lungenentzündung, Hirnhautentzündung, Blutstrominfektion",
    spread: "weltweit",
    summary:
      "Das Bakterium, das weltweit die meisten Todesfälle verursacht: In der großen Erhebung zu bakteriellen Infektionen stand es 2019 mit rund 1,2 Millionen Toten an der Spitze. Es sitzt bei vielen gesunden Menschen im Nasenrachen und wird nur bei einem Teil gefährlich, vor allem bei Kleinkindern, alten und immungeschwächten Menschen.",
    deathsPerYear: rng(1_000_000, 1_190_000, 1_400_000),
    deathsYear: "2019",
    deathsNote:
      "Alle mit dem Erreger verbundenen Todesfälle, nicht nur Lungenentzündungen. Rund 300.000 davon sind Kinder unter fünf Jahren.",
    regions: [
      { name: "Afrika südlich der Sahara", share: 0.3, note: "Höchste Sterblichkeit bei Kleinkindern" },
      { name: "Süd- und Südostasien", share: 0.28 },
      { name: "Westpazifik und Ostasien", share: 0.16 },
      { name: "Hocheinkommensländer", share: 0.14, note: "Vor allem Todesfälle im höheren Alter" },
      { name: "Lateinamerika, Nordafrika, Nahost", share: 0.12 },
    ],
    transmission: ["troepfchen", "kontakt"],
    transmissionNote:
      "Übertragung durch Tröpfchen beim Husten und Niesen und über die Hände. Die Besiedelung des Nasenrachens ist bei Kindern sehr häufig und meist harmlos; erst wenn der Keim in Lunge, Blut oder Hirnhäute vordringt, entsteht eine schwere Erkrankung.",
    cfr: { low: 5, high: 20 },
    cfrNote:
      "Bei im Krankenhaus behandelter Lungenentzündung einstellige bis mittlere zweistellige Prozentwerte je nach Alter; bei Hirnhautentzündung deutlich höher, oft mit Dauerschäden.",
    incubation: "1 bis 3 Tage",
    reservoir: "Nasenrachen des Menschen, besonders bei Kleinkindern.",
    vaccine:
      "Konjugatimpfstoffe gegen 10 bis 20 der über 100 Serotypen; in Deutschland empfohlen für Säuglinge und Menschen ab 60.",
    treatment: "Antibiotika, meist Penicilline; Resistenzen nehmen zu.",
    prevention: [
      "Impfung von Säuglingen und älteren Menschen",
      "Rauchverzicht und bessere Luft in Innenräumen senken das Risiko",
      "Zurückhaltender Antibiotikaeinsatz, damit Penicillin wirksam bleibt",
    ],
    riskGroup: 2,
    relatedIds: ["staph-aureus", "klebsiella"],
    confidence: "mittel",
    sourceIds: ["gram", "gbd", "who-amr"],
  },
  {
    id: "staph-aureus",
    name: "Staphylococcus aureus",
    aliases: ["MRSA (resistente Form)"],
    kind: "bakterium",
    agent: "Staphylococcus aureus",
    disease: "Wundinfektion, Blutstrominfektion, Herzinnenhautentzündung",
    spread: "weltweit",
    summary:
      "Der klassische Krankenhauskeim und mit rund 1,1 Millionen Toten pro Jahr das zweittödlichste Bakterium. Etwa ein Drittel aller Menschen trägt ihn auf Haut und Schleimhäuten, ohne krank zu sein. Gefährlich wird er, wenn er über Wunden, Katheter oder Implantate in den Körper gelangt. Die resistente Form MRSA ist der bekannteste Erreger der Antibiotikakrise.",
    deathsPerYear: rng(950_000, 1_100_000, 1_300_000),
    deathsYear: "2019",
    deathsNote:
      "Rund 100.000 dieser Todesfälle gehen direkt auf die Methicillin-Resistenz (MRSA) zurück – mehr als bei jedem anderen resistenten Keim.",
    regions: [
      { name: "Hocheinkommensländer", share: 0.25, note: "Hohe Zahl durch Krankenhausbehandlungen und hohes Alter" },
      { name: "Afrika südlich der Sahara", share: 0.24 },
      { name: "Süd- und Südostasien", share: 0.23 },
      { name: "Westpazifik und Ostasien", share: 0.15 },
      { name: "Lateinamerika, Nordafrika, Nahost", share: 0.13 },
    ],
    transmission: ["kontakt", "umwelt"],
    transmissionNote:
      "Vor allem über Hände, Kleidung und Oberflächen, in der Pflege und bei Operationen. Der Keim überdauert trocken auf Flächen wochenlang. Eine Infektion stammt oft von den eigenen Keimen des Patienten, die bei einem Eingriff in die Blutbahn geraten.",
    cfr: { low: 10, high: 30 },
    cfrNote:
      "Bei einer Blutstrominfektion stirbt etwa jeder fünfte bis dritte Patient; bei MRSA ist die Sterblichkeit höher, weil die wirksamen Antibiotika fehlen.",
    incubation: "Stunden bis Tage, bei Wundinfektionen oft 4 bis 10 Tage nach dem Eingriff",
    reservoir: "Haut und Nasenvorhof des Menschen; auch Nutztiere (Schweine, Mastvieh).",
    vaccine: "Keiner. Mehrere Kandidaten sind in Studien gescheitert.",
    treatment:
      "Antibiotika nach Empfindlichkeitsprüfung; bei MRSA Reserveantibiotika. Fremdkörper wie Katheter müssen oft entfernt werden.",
    prevention: [
      "Händedesinfektion – die wirksamste Einzelmaßnahme im Krankenhaus",
      "Katheter und Zugänge so kurz wie möglich liegen lassen",
      "Screening und Isolierung von MRSA-Trägern bei Aufnahme",
      "Weniger Antibiotika in der Tierhaltung",
    ],
    riskGroup: 2,
    relatedIds: ["pneumokokken", "e-coli", "klebsiella"],
    confidence: "mittel",
    sourceIds: ["gram", "who-amr", "rki"],
  },
  {
    id: "e-coli",
    name: "Escherichia coli",
    aliases: ["E. coli", "EHEC (eine Form)"],
    kind: "bakterium",
    agent: "Escherichia coli",
    disease: "Harnwegsinfektion, Blutstrominfektion, Durchfall",
    spread: "weltweit",
    summary:
      "Ein normaler Darmbewohner, der zugleich zu den tödlichsten Bakterien gehört: rund 950.000 Todesfälle pro Jahr. Die meisten entstehen, wenn der Keim aus dem Darm in Harnwege, Bauchraum oder Blut gelangt. Einzelne Stämme wie EHEC bilden Gifte und lösen schwere, blutige Durchfälle aus.",
    deathsPerYear: rng(800_000, 950_000, 1_100_000),
    deathsYear: "2019",
    deathsNote:
      "Darin enthalten sind Durchfallerkrankungen bei Kleinkindern und Blutstrominfektionen bei alten Menschen – zwei ganz verschiedene Muster.",
    regions: [
      { name: "Afrika südlich der Sahara", share: 0.28 },
      { name: "Süd- und Südostasien", share: 0.26 },
      { name: "Hocheinkommensländer", share: 0.2 },
      { name: "Westpazifik und Ostasien", share: 0.14 },
      { name: "Lateinamerika, Nordafrika, Nahost", share: 0.12 },
    ],
    transmission: ["wasser-nahrung", "kontakt"],
    transmissionNote:
      "Verunreinigtes Wasser und Lebensmittel, rohes Hackfleisch, Rohmilch und Sprossen, dazu Schmierinfektionen über die Hände. Harnwegsinfektionen gehen meist von den eigenen Darmkeimen aus und sind nicht ansteckend.",
    cfr: { low: 1, high: 20 },
    cfrNote:
      "Durchfall ist bei guter Flüssigkeitsversorgung selten tödlich; eine Blutstrominfektion endet bei alten Menschen in bis zu einem Fünftel der Fälle tödlich. Beim EHEC-Ausbruch 2011 in Deutschland starben 53 von rund 3.800 Erkrankten.",
    incubation: "1 bis 4 Tage, bei EHEC bis 8 Tage",
    reservoir: "Darm von Mensch und Tier, besonders Wiederkäuer.",
    vaccine: "Keiner im breiten Einsatz.",
    treatment:
      "Bei Durchfall vor allem Flüssigkeit und Elektrolyte; bei invasiven Infektionen Antibiotika. ESBL-bildende Stämme sind gegen viele Mittel resistent.",
    prevention: [
      "Sauberes Trinkwasser und Abwasserentsorgung",
      "Küchenhygiene: Fleisch durchgaren, Rohmilch meiden, Schneidebretter trennen",
      "Händewaschen nach Tierkontakt und Toilette",
    ],
    riskGroup: 2,
    riskGroupNote:
      "Der normale Darmstamm K12 gilt als Risikogruppe 1; EHEC-Stämme sind in Risikogruppe 3 eingestuft.",
    notifiable: true,
    relatedIds: ["klebsiella", "cholera", "typhus"],
    confidence: "mittel",
    sourceIds: ["gram", "gbd", "rki"],
  },
  {
    id: "klebsiella",
    name: "Klebsiella pneumoniae",
    kind: "bakterium",
    agent: "Klebsiella pneumoniae",
    disease: "Lungenentzündung, Blutstrominfektion bei Neugeborenen",
    spread: "weltweit",
    summary:
      "Ein Krankenhauskeim mit rund 790.000 Todesfällen pro Jahr und einer der Treiber der Antibiotikakrise: Stämme, die auch die Reserveantibiotika der Carbapenem-Gruppe abbauen, breiten sich weltweit aus. Besonders betroffen sind Frühgeborene auf Neugeborenenstationen.",
    deathsPerYear: rng(650_000, 790_000, 950_000),
    deathsYear: "2019",
    deathsNote:
      "Die WHO führt carbapenemresistente Klebsiellen in der höchsten Prioritätsstufe ihrer Liste bedrohlicher resistenter Keime.",
    regions: [
      { name: "Süd- und Südostasien", share: 0.3, note: "Hohe Raten resistenter Stämme in Indien und Pakistan" },
      { name: "Afrika südlich der Sahara", share: 0.26, note: "Ausbrüche auf Neugeborenenstationen" },
      { name: "Westpazifik und Ostasien", share: 0.16 },
      { name: "Hocheinkommensländer", share: 0.15 },
      { name: "Lateinamerika, Nordafrika, Nahost", share: 0.13 },
    ],
    transmission: ["kontakt", "umwelt"],
    transmissionNote:
      "Über Hände, Beatmungsschläuche, Katheter und feuchte Oberflächen wie Waschbecken und Siphons. Außerhalb von Krankenhäusern spielt der Keim als Erreger kaum eine Rolle.",
    cfr: { low: 20, high: 50 },
    cfrNote:
      "Bei carbapenemresistenten Blutstrominfektionen stirbt oft die Hälfte der Patienten, weil kaum ein Antibiotikum wirkt.",
    incubation: "Meist wenige Tage nach Beginn der Behandlung oder Beatmung",
    reservoir: "Darm des Menschen, feuchte Oberflächen und Abflüsse in Kliniken.",
    vaccine: "Keiner.",
    treatment:
      "Antibiotika nach Resistenzprüfung; bei Carbapenemresistenz nur noch wenige, teure und schlechter verträgliche Mittel.",
    prevention: [
      "Händehygiene und Isolierung von Trägern",
      "Überwachung der Resistenzen auf jeder Station",
      "Kontrolle von Waschbecken und Abflüssen als Keimreservoir",
      "Antibiotikaeinsatz begrenzen (Antibiotic Stewardship)",
    ],
    riskGroup: 2,
    relatedIds: ["staph-aureus", "e-coli", "pneumokokken"],
    confidence: "mittel",
    sourceIds: ["gram", "who-amr", "rki"],
  },
  {
    id: "cholera",
    name: "Cholera",
    kind: "bakterium",
    agent: "Vibrio cholerae O1 und O139",
    disease: "Cholera: massiver wässriger Durchfall",
    spread: "regional",
    summary:
      "Eine Krankheit der fehlenden Wasserversorgung: Der Erreger kommt über verunreinigtes Trinkwasser und löst so starken Durchfall aus, dass Erwachsene innerhalb von Stunden an Flüssigkeitsverlust sterben können. Mit einfacher Trinklösung überleben fast alle Erkrankten – deshalb ist jede Cholerawelle vor allem ein Zeichen von Krieg, Flucht und zerstörter Infrastruktur.",
    deathsPerYear: rng(21_000, 95_000, 143_000),
    deathsYear: "Modellschätzung, zuletzt 2015",
    deathsNote:
      "Gemeldet werden weit weniger Todesfälle (2023 rund 4.000), weil viele Länder Cholera aus Angst vor Handels- und Reisefolgen nicht als solche melden. Die WHO rechnet mit 1,3 bis 4 Millionen Erkrankungen pro Jahr.",
    regions: [
      { name: "Afrika südlich der Sahara", share: 0.6, note: "Ausbrüche in Nigeria, Malawi, Mosambik, Sudan, DR Kongo" },
      { name: "Südasien", share: 0.25, note: "Endemisch im Ganges-Brahmaputra-Delta – Ursprungsregion aller Pandemien" },
      { name: "Östliches Mittelmeer", share: 0.1, note: "Jemen: größter dokumentierter Ausbruch der Geschichte" },
      { name: "Amerika und übrige Welt", share: 0.05, note: "Haiti seit 2010" },
    ],
    transmission: ["wasser-nahrung"],
    transmissionNote:
      "Verunreinigtes Trinkwasser, rohe Meeresfrüchte und mit Fäkalien belastete Lebensmittel. Von Mensch zu Mensch wird Cholera praktisch nicht direkt übertragen; der Weg führt immer über Wasser oder Nahrung.",
    r0: { low: 1, high: 3 },
    cfr: { low: 1, high: 50 },
    cfrNote:
      "Mit rechtzeitiger Flüssigkeitsgabe unter 1 Prozent. Ohne Behandlung sterben bei der schweren Form bis zur Hälfte der Erkrankten, manche innerhalb von Stunden.",
    incubation: "Wenige Stunden bis 5 Tage",
    contagious: "Solange Erreger im Stuhl ausgeschieden werden, meist 1 bis 10 Tage nach Abklingen.",
    reservoir: "Brack- und Küstenwasser, dort an Plankton gebunden; außerdem Menschen in Ausbruchsgebieten.",
    vaccine: "Mehrere Schluckimpfstoffe; der weltweite Vorrat ist seit Jahren knapp und wird rationiert.",
    treatment:
      "Orale Rehydratationslösung, bei schweren Fällen Infusionen; Antibiotika verkürzen die Ausscheidung.",
    prevention: [
      "Sauberes Trinkwasser und Abwasserentsorgung – die einzige dauerhafte Lösung",
      "Chlorung und Abkochen in Ausbruchsgebieten",
      "Schluckimpfung für Bevölkerungen in Lagern und Krisenregionen",
      "Behandlungszentren mit Trinklösung in Reichweite jedes Dorfes",
    ],
    riskGroup: 2,
    notifiable: true,
    outbreaks: [
      "Jemen ab 2016: über 2,5 Millionen Verdachtsfälle und rund 4.000 Tote – der größte erfasste Ausbruch",
      "Haiti ab Oktober 2010: rund 820.000 Fälle und über 9.700 Tote, eingeschleppt nach dem Erdbeben",
      "London 1854: John Snow weist am Brunnen in der Broad Street den Wasserweg nach und begründet die Epidemiologie",
    ],
    relatedIds: ["typhus", "e-coli"],
    confidence: "niedrig",
    sourceIds: ["who-cholera", "gbd"],
  },
  {
    id: "typhus",
    name: "Typhus",
    aliases: ["Typhus abdominalis"],
    kind: "bakterium",
    agent: "Salmonella enterica Serovar Typhi",
    disease: "Typhus: hohes Fieber über Wochen, Darmblutungen",
    spread: "regional",
    summary:
      "Eine reine Armutskrankheit: Der Erreger wird über verunreinigtes Wasser und Nahrung aufgenommen und löst wochenlanges hohes Fieber aus. Rund 9 Millionen Menschen erkranken jährlich, etwa 110.000 sterben. In Südasien breiten sich Stämme aus, gegen die fast alle gängigen Antibiotika wirkungslos sind.",
    deathsPerYear: rng(76_000, 110_000, 160_000),
    deathsYear: "2019",
    deathsNote:
      "Zusätzlich sterben Menschen an Paratyphus. Besonders betroffen sind Kinder im Schulalter.",
    regions: [
      { name: "Südasien", share: 0.7, note: "Pakistan, Indien, Bangladesch, Nepal; dort auch die extrem resistenten Stämme" },
      { name: "Afrika südlich der Sahara", share: 0.2 },
      { name: "Südostasien und Westpazifik", share: 0.08 },
      { name: "Übrige Welt", share: 0.02, note: "In Europa fast nur als Reisekrankheit" },
    ],
    transmission: ["wasser-nahrung"],
    transmissionNote:
      "Über Trinkwasser und Lebensmittel, die mit Fäkalien von Erkrankten oder Dauerausscheidern in Berührung kamen. Ein kleiner Teil der Geheilten trägt den Erreger jahrelang in der Gallenblase und steckt ohne eigene Beschwerden andere an.",
    cfr: { low: 1, high: 20 },
    cfrNote:
      "Mit wirksamen Antibiotika unter 1 Prozent, ohne Behandlung 10 bis 20 Prozent. Bei extrem resistenten Stämmen steigt das Risiko wieder.",
    incubation: "6 bis 30 Tage, meist 1 bis 2 Wochen",
    contagious: "Während der Erkrankung und so lange, wie Erreger ausgeschieden werden; Dauerausscheider über Jahre.",
    reservoir: "Ausschließlich der Mensch, vor allem Dauerausscheider.",
    vaccine:
      "Konjugatimpfstoff mit langer Schutzdauer, von der WHO für Hochrisikoländer empfohlen; dazu älterer Schluck- und Polysaccharidimpfstoff.",
    treatment: "Antibiotika; die Auswahl wird durch Resistenzen in Südasien zunehmend eng.",
    prevention: [
      "Trinkwasseraufbereitung und Abwasserentsorgung",
      "Impfung von Kindern in Ländern mit hoher Krankheitslast",
      "Dauerausscheider finden und behandeln, Tätigkeitsverbot in der Lebensmittelverarbeitung",
    ],
    riskGroup: 3,
    riskGroupNote: "Risikogruppe 3 (**): schwere Krankheit, aber keine Gefahr durch die Luft.",
    notifiable: true,
    relatedIds: ["cholera", "e-coli"],
    confidence: "niedrig",
    sourceIds: ["who-typhoid", "gbd"],
  },
  {
    id: "pest",
    name: "Pest",
    aliases: ["Schwarzer Tod", "Beulenpest", "Lungenpest"],
    kind: "bakterium",
    agent: "Yersinia pestis",
    disease: "Beulenpest, Lungenpest, Pestsepsis",
    spread: "ausbrueche",
    summary:
      "Der Erreger, der die tödlichste Epidemie der Menschheitsgeschichte verursacht hat: Der Schwarze Tod tötete im 14. Jahrhundert geschätzt ein Drittel bis die Hälfte der Bevölkerung Europas. Die Pest ist nicht verschwunden, sondern lebt in Nagerpopulationen weiter und verursacht jedes Jahr einige hundert Fälle, vor allem in Madagaskar und der DR Kongo. Früh mit Antibiotika behandelt ist sie heute meist heilbar.",
    deathsPerYear: rng(50, 120, 250),
    deathsYear: "Mittel der letzten Jahre",
    deathsNote:
      "Zwischen 2010 und 2015 meldete die WHO 3.248 Fälle und 584 Todesfälle weltweit. Historisch: 25 bis 50 Millionen Tote im Schwarzen Tod (1347–1351), rund 12 Millionen in der dritten Pandemie in Indien und China ab 1855.",
    regions: [
      { name: "Madagaskar", share: 0.7, note: "Über drei Viertel aller weltweit gemeldeten Fälle; jährliche Saison von September bis April" },
      { name: "DR Kongo und Ostafrika", share: 0.2, note: "Ituri-Region" },
      { name: "Peru und Bolivien", share: 0.05 },
      { name: "USA (Südwesten)", share: 0.03, note: "Rund 7 Fälle pro Jahr, Reservoir in Präriehunden und Erdhörnchen" },
      { name: "Zentralasien, China, Mongolei", share: 0.02, note: "Einzelfälle nach Kontakt mit Murmeltieren" },
    ],
    transmission: ["vektor", "tier", "troepfchen"],
    transmissionNote:
      "Normalerweise durch den Stich von Flöhen, die auf Ratten, Murmeltieren und anderen Nagern leben, oder beim Schlachten infizierter Tiere. Die Beulenpest ist von Mensch zu Mensch kaum übertragbar. Bei der Lungenpest dagegen überträgt sich der Erreger direkt durch Tröpfchen – diese Form ist unbehandelt fast immer tödlich.",
    cfr: { low: 10, high: 100 },
    cfrNote:
      "Beulenpest unbehandelt 30 bis 60 Prozent, mit Antibiotika rund 10 Prozent. Lungenpest ist ohne sofortige Behandlung praktisch immer tödlich.",
    incubation: "1 bis 7 Tage, bei Lungenpest nur 1 bis 3 Tage",
    reservoir: "Wildnager (Ratten, Murmeltiere, Präriehunde, Erdhörnchen) und ihre Flöhe.",
    vaccine: "Kein zugelassener Impfstoff im allgemeinen Einsatz.",
    treatment: "Antibiotika, wirksam nur bei sehr frühem Beginn; bei Lungenpest innerhalb von Stunden.",
    prevention: [
      "Nagetier- und Flohbekämpfung in Siedlungen in Pestgebieten",
      "Kein Kontakt mit toten Nagern, Schutzkleidung beim Schlachten",
      "Kontaktpersonen von Lungenpestkranken vorbeugend behandeln",
    ],
    riskGroup: 3,
    notifiable: true,
    outbreaks: [
      "1347–1351: Schwarzer Tod, 25 bis 50 Millionen Tote in Europa, Nordafrika und Vorderasien",
      "541–549: Justinianische Pest im Oströmischen Reich",
      "2017 Madagaskar: über 2.400 Fälle, rund 200 Tote, ungewöhnlich viele davon Lungenpest in Städten",
    ],
        confidence: "mittel",
    sourceIds: ["who-plague"],
  },
  {
    id: "helicobacter",
    name: "Helicobacter pylori",
    kind: "bakterium",
    agent: "Helicobacter pylori",
    disease: "Magengeschwür und Magenkrebs",
    spread: "weltweit",
    summary:
      "Rund die Hälfte der Menschheit trägt dieses Bakterium im Magen. Meist bleibt es unbemerkt, bei einem Teil verursacht es Geschwüre und bei wenigen Magenkrebs – und weil Magenkrebs häufig ist, ist Helicobacter der Erreger, der weltweit die meisten Krebstoten verursacht. Es ist der einzige Erreger auf dieser Liste, den man mit einer einwöchigen Antibiotikatherapie dauerhaft loswird.",
    deathsPerYear: rng(450_000, 600_000, 700_000),
    deathsYear: "2022 (Krebstote)",
    deathsNote:
      "Weltweit starben 2022 rund 660.000 Menschen an Magenkrebs; etwa 75 bis 90 Prozent der Fälle werden Helicobacter zugerechnet. Dazu kommen Todesfälle durch blutende Magengeschwüre.",
    regions: [
      { name: "Ostasien", share: 0.45, note: "China, Japan und Korea tragen fast die Hälfte der Magenkrebsfälle; Japan und Korea screenen deshalb reihenweise" },
      { name: "Süd- und Südostasien", share: 0.15 },
      { name: "Lateinamerika", share: 0.12, note: "Hohe Besiedelungsrate in den Andenländern" },
      { name: "Europa und Zentralasien", share: 0.14 },
      { name: "Afrika und Nahost", share: 0.14, note: "Hohe Besiedelung, aber vergleichsweise wenig Magenkrebs („afrikanisches Rätsel“)" },
    ],
    transmission: ["kontakt", "wasser-nahrung"],
    transmissionNote:
      "Ansteckung meist in der Kindheit innerhalb der Familie, über Speichel, Erbrochenes und verunreinigtes Wasser. Enge Wohnverhältnisse und fehlende Wasserversorgung erhöhen die Rate deutlich; in Westeuropa sinkt sie von Generation zu Generation.",
    cfr: { low: 0, high: 2 },
    cfrNote:
      "Die Besiedelung selbst tötet nicht. Etwa 10 Prozent der Träger bekommen ein Geschwür, 1 bis 3 Prozent Magenkrebs – der dann in über der Hälfte der Fälle tödlich verläuft.",
    incubation: "Jahrzehnte zwischen Ansteckung und Krebs",
    reservoir: "Magenschleimhaut des Menschen.",
    vaccine: "Keiner zugelassen.",
    treatment:
      "Eradikationstherapie: zwei Antibiotika plus Säureblocker über 7 bis 14 Tage; Resistenzen machen Alternativschemata nötig.",
    prevention: [
      "Sauberes Wasser und bessere Wohnverhältnisse senken die Ansteckung in der Kindheit",
      "Testen und behandeln bei Magenbeschwerden und Geschwüren",
      "Reihenuntersuchungen in Hochrisikoländern (Japan, Südkorea) senken die Magenkrebssterblichkeit",
    ],
    riskGroup: 2,
    cancers: ["Magenkarzinom", "MALT-Lymphom des Magens"],
    relatedIds: ["hpv", "hepatitis-b", "epstein-barr"],
    confidence: "niedrig",
    sourceIds: ["iarc-infections", "iarc-globocan", "gbd"],
  },
  {
    id: "milzbrand",
    name: "Milzbrand",
    aliases: ["Anthrax", "Hadernkrankheit"],
    kind: "bakterium",
    agent: "Bacillus anthracis",
    disease: "Haut-, Darm- und Lungenmilzbrand",
    spread: "regional",
    summary:
      "Eine Tierseuche, die auf Menschen übergeht: Der Erreger bildet Sporen, die Jahrzehnte im Boden überdauern. Angesteckt werden fast nur Menschen, die mit erkrankten Weidetieren, deren Fleisch, Häuten oder Wolle arbeiten – historisch eine klassische Berufskrankheit der Gerber, Weber und Lumpensortierer. Von Mensch zu Mensch wird Milzbrand nicht übertragen.",
    deathsPerYear: rng(100, 500, 1_500),
    deathsYear: "Grobe Größenordnung",
    deathsNote:
      "Es gibt keine belastbare weltweite Zählung. Geschätzt werden 2.000 bis 20.000 Erkrankungen pro Jahr, überwiegend die milde Hautform. Erfasst werden vor allem Ausbrüche in Regionen mit Weidewirtschaft ohne Tierimpfung.",
    regions: [
      { name: "Afrika südlich der Sahara", share: null, note: "Sambia, Simbabwe, Äthiopien, Nigeria: Ausbrüche nach dem Verzehr verendeter Rinder" },
      { name: "Zentral- und Südasien", share: null, note: "Bangladesch, Indien, Kasachstan, Georgien" },
      { name: "Südamerika", share: null, note: "Peru, Bolivien" },
      { name: "Europa und Nordamerika", share: null, note: "Einzelfälle; in Deutschland seit Jahrzehnten keine Fälle bei Menschen" },
    ],
    transmission: ["tier", "umwelt"],
    transmissionNote:
      "Über Hautverletzungen beim Umgang mit erkrankten Tieren und Tierprodukten, durch den Verzehr unzureichend gegarten Fleischs verendeter Tiere und durch Einatmen von Sporen in der Tierhaarverarbeitung. Sporen bleiben auf Weiden („Milzbrandäcker“) über Jahrzehnte infektiös und kommen nach Überflutungen oder Tauwetter wieder an die Oberfläche.",
    cfr: { low: 1, high: 90 },
    cfrNote:
      "Hautmilzbrand unbehandelt rund 20 Prozent, behandelt unter 1 Prozent. Die Darmform liegt bei 25 bis 60 Prozent, die Lungenform ist auch mit intensivmedizinischer Behandlung in der Mehrzahl der Fälle tödlich.",
    incubation: "1 bis 7 Tage, selten länger",
    contagious: "Keine Ansteckung von Mensch zu Mensch.",
    reservoir: "Sporen im Boden; Weidetiere wie Rinder, Schafe, Ziegen, Antilopen und Flusspferde.",
    vaccine:
      "Impfstoffe für Nutztiere sind das zentrale Mittel; Impfungen für Menschen sind auf beruflich Exponierte beschränkt und in Deutschland nicht verfügbar.",
    treatment: "Antibiotika, bei früher Gabe gut wirksam; bei der Lungenform zusätzlich Antikörper.",
    prevention: [
      "Impfung der Weidetiere – unterbricht die Kette dort, wo sie beginnt",
      "Verendete Tiere nicht schlachten, sondern unschädlich beseitigen",
      "Schutzkleidung und Absaugung in Gerbereien und der Wollverarbeitung",
      "Bekannte Milzbrandäcker kennzeichnen und nicht beweiden",
    ],
    riskGroup: 3,
    notifiable: true,
    outbreaks: [
      "Sibirien 2016: Nach einem heißen Sommer taute der Kadaver eines 1941 verendeten Rentiers auf der Jamal-Halbinsel auf; über 2.300 Rentiere verendeten, ein Junge starb",
      "Simbabwe 1978–1980: Großer Ausbruch mit über 10.000 gemeldeten Erkrankungen bei Menschen während des Bürgerkriegs",
    ],
    confidence: "sehr-niedrig",
    sourceIds: ["who-anthrax", "rki"],
  },

  // ───────────── Viren ─────────────
  {
    id: "covid-19",
    name: "SARS-CoV-2",
    aliases: ["Covid-19", "Coronavirus"],
    kind: "virus",
    agent: "Severe acute respiratory syndrome coronavirus 2",
    disease: "Covid-19",
    spread: "weltweit",
    summary:
      "Der Erreger der tödlichsten Pandemie seit der Spanischen Grippe. Gemeldet sind über 7 Millionen Todesfälle, nach Berechnung der Übersterblichkeit starben in den Jahren 2020 und 2021 jedoch rund 14,9 Millionen Menschen mehr als zu erwarten war. Das Virus ist nicht verschwunden, sondern zirkuliert weiter in Wellen, mit deutlich geringerer Sterblichkeit durch Impfung und erworbene Immunität.",
    deathsPerYear: rng(4_900_000, 7_400_000, 9_000_000),
    deathsYear: "Mittel der Jahre 2020 und 2021",
    deathsNote:
      "Die WHO schätzt die Übersterblichkeit für 2020/21 auf 14,9 Millionen (13,3–16,6 Mio.), gemeldet wurden für diesen Zeitraum nur 5,4 Millionen. Seit 2023 liegen die gemeldeten Zahlen bei unter 100.000 pro Jahr – teils, weil weniger gestorben wird, teils, weil kaum noch getestet und gemeldet wird.",
    regions: [
      { name: "Südostasien", share: 0.3, note: "Indien: geschätzt 4,7 Mio. Übersterblichkeit 2020/21, der höchste Wert weltweit" },
      { name: "Europa", share: 0.21, note: "Hohe gemeldete Sterblichkeit, gute Datenlage" },
      { name: "Amerika", share: 0.21, note: "USA über 1,1 Mio. gemeldete Todesfälle, Brasilien über 700.000" },
      { name: "Östliches Mittelmeer", share: 0.11 },
      { name: "Afrika", share: 0.1, note: "Junge Bevölkerung, aber sehr lückenhafte Erfassung" },
      { name: "Westpazifik", share: 0.07, note: "Lange sehr niedrige Zahlen, große Welle in China ab Ende 2022" },
    ],
    transmission: ["aerosol", "troepfchen", "kontakt"],
    transmissionNote:
      "Vor allem über Aerosole in Innenräumen: Die Viren schweben in feinen Tröpfchen und sammeln sich in schlecht gelüfteten Räumen an. Auf kurze Distanz kommen größere Tröpfchen dazu. Ansteckend ist man bereits ein bis zwei Tage vor den ersten Beschwerden – der Grund, warum sich das Virus kaum durch Isolierung Erkrankter aufhalten ließ.",
    r0: { low: 2.5, high: 10 },
    r0Note:
      "Die ursprüngliche Variante aus Wuhan lag bei etwa 2,5 bis 3,5. Für Omikron wurden Werte um 8 bis 10 geschätzt, vergleichbar mit Windpocken.",
    cfr: { low: 0.05, high: 3 },
    cfrNote:
      "Die Sterblichkeit hängt extrem vom Alter ab: Bei unter 50-Jährigen lag sie vor der Impfung unter 0,1 Prozent, bei über 80-Jährigen über 10 Prozent. Impfung und Immunität haben sie insgesamt etwa auf das Niveau einer schweren Grippewelle gesenkt.",
    incubation: "2 bis 14 Tage; bei Omikron meist nur 2 bis 4 Tage",
    contagious: "Ein bis zwei Tage vor bis etwa acht Tage nach Symptombeginn.",
    reservoir: "Fledermäuse als Ursprungsreservoir; inzwischen der Mensch, dazu Nerze, Hirsche und Hauskatzen.",
    vaccine:
      "Mehrere Impfstoffe seit Dezember 2020, darunter die ersten zugelassenen mRNA-Impfstoffe. Sie schützen gut vor schwerer Krankheit, nur begrenzt und kurz vor Ansteckung; die Zusammensetzung wird wie bei der Grippe an die Varianten angepasst.",
    treatment:
      "Antivirale Mittel in den ersten Tagen, Sauerstoff, Kortison und Gerinnungshemmer bei schwerem Verlauf.",
    prevention: [
      "Lüften und Luftfilter in Innenräumen",
      "Impfung, besonders für Menschen über 60 und mit Vorerkrankungen",
      "Masken (FFP2) bei hoher Welle in Kliniken und Pflegeheimen",
      "Krankheitsgeld und Homeoffice, damit Erkrankte zu Hause bleiben können",
    ],
    riskGroup: 3,
    notifiable: true,
    outbreaks: [
      "Dezember 2019: erste Fälle in Wuhan; 11. März 2020 erklärt die WHO die Pandemie",
      "Frühjahr 2020: Bergamo und New York mit Massengräbern und überfüllten Kliniken",
      "April bis Juni 2021: Delta-Welle in Indien mit Sauerstoffmangel und offenen Verbrennungsplätzen",
    ],
    relatedIds: ["grippe"],
    confidence: "mittel",
    sourceIds: ["who-covid", "who-excess", "owid"],
  },
  {
    id: "grippe",
    name: "Grippe",
    aliases: ["Influenza", "echte Grippe"],
    kind: "virus",
    agent: "Influenzaviren A und B",
    disease: "Influenza",
    spread: "weltweit",
    summary:
      "Jeden Winter sterben weltweit zwischen 290.000 und 650.000 Menschen an der Grippe. Das Virus verändert sich ständig, deshalb muss der Impfstoff jedes Jahr neu zusammengesetzt werden und deshalb kann niemand dauerhaft immun werden. Alle paar Jahrzehnte entsteht aus Tiergrippeviren eine neue Variante, gegen die fast niemand Schutz hat – dann entsteht eine Pandemie wie 1918.",
    deathsPerYear: rng(290_000, 450_000, 650_000),
    deathsYear: "Mittel der Jahre vor 2020",
    deathsNote:
      "Die WHO zählt 290.000 bis 650.000 Todesfälle durch Atemwegserkrankungen; rechnet man Herz-Kreislauf-Folgen hinzu, liegen die Schätzungen höher. Die Spanische Grippe von 1918 bis 1920 tötete 20 bis 50 Millionen Menschen, mehr als der Erste Weltkrieg.",
    regions: [
      { name: "Südostasien und Westpazifik", share: 0.35, note: "Große Bevölkerung, ganzjährige Übertragung in den Tropen" },
      { name: "Afrika südlich der Sahara", share: 0.21, note: "Höchste Sterblichkeit pro Kopf bei Kindern unter 5 Jahren" },
      { name: "Europa", share: 0.17, note: "Sterblichkeit konzentriert auf Menschen über 75" },
      { name: "Amerika", share: 0.16 },
      { name: "Östliches Mittelmeer", share: 0.11 },
    ],
    transmission: ["troepfchen", "aerosol", "kontakt"],
    transmissionNote:
      "Tröpfchen und Aerosole beim Husten, Niesen und Sprechen, dazu Hände und Oberflächen. Die Übertragung ist in trockener Winterluft und in Innenräumen deutlich leichter – daher die ausgeprägte Saison in gemäßigten Breiten.",
    r0: { low: 1.2, high: 2 },
    r0Note:
      "Saisonale Grippe liegt bei 1,2 bis 1,4, die Pandemie von 1918 wird auf 1,8 bis 2,0 geschätzt.",
    cfr: { low: 0.01, high: 0.1 },
    cfrNote:
      "Saisonal weit unter 0,1 Prozent, aber mit vielen Millionen Erkrankten. Die Vogelgrippe H5N1 hat bei den rund 900 bekannten Erkrankungen von Menschen eine Sterblichkeit von etwa 50 Prozent – überträgt sich bisher aber nicht von Mensch zu Mensch.",
    incubation: "1 bis 4 Tage",
    contagious: "Etwa einen Tag vor bis fünf bis sieben Tage nach Symptombeginn; Kinder länger.",
    reservoir:
      "Wasservögel sind das natürliche Reservoir aller Influenza-A-Viren; Schweine gelten als Mischgefäß, in dem menschliche und Vogelviren Gene tauschen.",
    vaccine:
      "Jährlich neu angepasster Impfstoff; die Wirksamkeit schwankt je nach Treffsicherheit der Vorhersage zwischen etwa 20 und 60 Prozent.",
    treatment: "Antivirale Mittel in den ersten 48 Stunden; sonst symptomatisch.",
    prevention: [
      "Jährliche Impfung für Menschen über 60, Schwangere, Vorerkrankte und medizinisches Personal",
      "Überwachung der Vogel- und Schweinegrippe, damit eine neue Pandemievariante früh auffällt",
      "Händehygiene, Lüften und Zuhausebleiben bei Fieber",
    ],
    riskGroup: 2,
    riskGroupNote:
      "Saisonale Influenzaviren sind in Risikogruppe 2 eingestuft, die hochpathogenen Vogelgrippeviren H5N1 und H7N9 in Risikogruppe 3.",
    notifiable: true,
    outbreaks: [
      "1918–1920 Spanische Grippe: 20 bis 50 Millionen Tote, auffällig viele junge Erwachsene",
      "1957/58 Asiatische Grippe und 1968/69 Hongkong-Grippe: je etwa 1 bis 4 Millionen Tote",
      "2009 Schweinegrippe H1N1: erste Pandemie mit Impfstoff im selben Jahr, geschätzt 150.000 bis 575.000 Tote",
    ],
    relatedIds: ["covid-19"],
    confidence: "mittel",
    sourceIds: ["who-influenza", "gbd"],
  },
  {
    id: "hiv",
    name: "HIV",
    aliases: ["Aids-Erreger"],
    kind: "virus",
    agent: "Humanes Immundefizienz-Virus 1 und 2",
    disease: "HIV-Infektion und Aids",
    spread: "weltweit",
    summary:
      "Seit Beginn der Epidemie Anfang der 1980er Jahre sind über 42 Millionen Menschen an Aids gestorben. Das Virus zerstört langsam die Immunabwehr, bis gewöhnliche Keime tödlich werden. Seit es wirksame Medikamente gibt, ist HIV eine behandelbare chronische Infektion: Wer behandelt wird, hat eine fast normale Lebenserwartung und überträgt das Virus nicht mehr. Gestorben wird dort, wo die Medikamente nicht ankommen.",
    deathsPerYear: rng(500_000, 630_000, 820_000),
    deathsYear: "2023",
    deathsNote:
      "Höchststand war 2004 mit etwa 2,1 Millionen Todesfällen. 39,9 Millionen Menschen leben mit HIV, rund 9 Millionen von ihnen ohne Therapie. Tuberkulose ist die häufigste Todesursache bei Menschen mit HIV.",
    regions: [
      { name: "Östliches und südliches Afrika", share: 0.41, deathsPerYear: rng(210_000, 260_000, 330_000), note: "Südafrika, Mosambik, Tansania; dort leben über 20 Millionen Menschen mit HIV" },
      { name: "Asien und Pazifik", share: 0.24, deathsPerYear: rng(110_000, 150_000, 200_000) },
      { name: "West- und Zentralafrika", share: 0.19, deathsPerYear: rng(89_000, 120_000, 160_000), note: "Nigeria mit der höchsten Zahl der Region" },
      { name: "Osteuropa und Zentralasien", share: 0.07, deathsPerYear: rng(33_000, 42_000, 55_000), note: "Eine der wenigen Regionen mit steigenden Zahlen" },
      { name: "Lateinamerika und Karibik", share: 0.05, deathsPerYear: rng(25_000, 33_000, 42_000) },
      { name: "Westeuropa, Nordamerika, Nahost", share: 0.04, deathsPerYear: rng(15_000, 21_000, 28_000) },
    ],
    transmission: ["sexuell", "blut", "mutter-kind"],
    transmissionNote:
      "Ungeschützter Geschlechtsverkehr, gemeinsam benutzte Spritzen, unsichere Blutprodukte und die Übertragung von der Mutter auf das Kind bei Geburt und Stillen. Über Speichel, Händeschütteln, Toiletten, Geschirr oder Insektenstiche wird HIV nicht übertragen. Unter wirksamer Therapie ist das Virus im Blut nicht mehr nachweisbar und wird sexuell nicht weitergegeben.",
    r0: { low: 2, high: 5 },
    r0Note: "Nur für Epidemien ohne Behandlung sinnvoll; durch Therapie und Prophylaxe lässt sich der Wert unter 1 drücken.",
    cfr: { low: 0, high: 100 },
    cfrNote:
      "Ohne Behandlung sterben praktisch alle Infizierten, im Mittel 10 bis 15 Jahre nach der Ansteckung. Mit durchgehender Therapie ist die Lebenserwartung nahezu normal.",
    incubation:
      "Akute Phase 2 bis 4 Wochen nach Ansteckung; ohne Therapie 8 bis 10 Jahre bis zum Ausbruch von Aids.",
    contagious: "Lebenslang, am stärksten in den ersten Wochen und im Aids-Stadium; unter wirksamer Therapie sexuell nicht übertragbar.",
    reservoir:
      "Der Mensch. Ursprung sind Affenviren (SIV) aus Schimpansen und Rußmangaben in West- und Zentralafrika.",
    vaccine: "Keiner. Über 30 Jahre Impfstoffforschung ohne Durchbruch.",
    treatment:
      "Antiretrovirale Kombinationstherapie, heute oft eine Tablette täglich oder eine Spritze alle zwei Monate. Sie heilt nicht, unterdrückt das Virus aber vollständig.",
    prevention: [
      "Therapie für alle Infizierten – wirksamste Prävention, weil behandelte Menschen nicht übertragen",
      "PrEP: vorbeugende Medikamente für Menschen mit hohem Risiko",
      "Kondome, sterile Spritzen und Substitutionsprogramme",
      "Testen und behandeln in der Schwangerschaft verhindert die Übertragung auf das Kind fast vollständig",
    ],
    riskGroup: 3,
    riskGroupNote: "Risikogruppe 3 (**): schwere Krankheit, aber keine Übertragung über die Luft.",
    notifiable: true,
    cancers: ["Kaposi-Sarkom", "Non-Hodgkin-Lymphome", "Gebärmutterhalskrebs (durch geschwächte Abwehr)"],
    relatedIds: ["tuberkulose", "cryptococcus", "hepatitis-b"],
    confidence: "hoch",
    sourceIds: ["unaids", "who-hiv", "gbd"],
  },
  {
    id: "hepatitis-b",
    name: "Hepatitis B",
    kind: "virus",
    agent: "Hepatitis-B-Virus (HBV)",
    disease: "Leberentzündung, Leberzirrhose, Leberkrebs",
    spread: "weltweit",
    summary:
      "Die tödlichste Form der Virushepatitis: Rund 254 Millionen Menschen tragen das Virus chronisch in sich, etwa 1,1 Millionen sterben jährlich an den Spätfolgen. Wer sich als Säugling ansteckt, bleibt in neun von zehn Fällen chronisch infiziert – deshalb ist die Impfung direkt nach der Geburt die entscheidende Maßnahme.",
    deathsPerYear: rng(900_000, 1_100_000, 1_300_000),
    deathsYear: "2022",
    deathsNote:
      "Die Todesfälle entstehen Jahrzehnte nach der Ansteckung durch Leberzirrhose und Leberkrebs. Die Zahl ist zuletzt gestiegen, obwohl die Neuinfektionen durch Impfung stark zurückgehen.",
    regions: [
      { name: "Westpazifik", share: 0.4, note: "China allein rund 80 Millionen Infizierte" },
      { name: "Afrika", share: 0.25, note: "65 Millionen Infizierte; Impfung bei Geburt oft nicht verfügbar" },
      { name: "Südostasien", share: 0.18, note: "Indien rund 30 Millionen Infizierte" },
      { name: "Östliches Mittelmeer", share: 0.08 },
      { name: "Europa", share: 0.06 },
      { name: "Amerika", share: 0.03 },
    ],
    transmission: ["blut", "sexuell", "mutter-kind"],
    transmissionNote:
      "Blut und Körperflüssigkeiten: bei der Geburt von der Mutter auf das Kind, über unsterile Spritzen und medizinische Instrumente, Tätowierungen und Geschlechtsverkehr. Das Virus ist etwa 50- bis 100-mal ansteckender als HIV und überlebt außerhalb des Körpers mehrere Tage.",
    cfr: { low: 0, high: 25 },
    cfrNote:
      "Die akute Infektion verläuft meist mild. Von den chronisch Infizierten sterben 15 bis 25 Prozent an Zirrhose oder Leberkrebs, wenn sie nicht behandelt werden.",
    incubation: "6 Wochen bis 6 Monate",
    contagious: "Chronisch Infizierte lebenslang.",
    reservoir: "Der Mensch.",
    vaccine:
      "Seit 1982 verfügbar, sehr wirksam. Die WHO empfiehlt die erste Dosis innerhalb von 24 Stunden nach der Geburt; weltweit erreichen sie nur rund 45 Prozent der Neugeborenen.",
    treatment:
      "Virushemmende Tabletten unterdrücken das Virus dauerhaft und verhindern Zirrhose und Krebs, heilen aber nicht. Nur ein Bruchteil der Infizierten weiß von der Infektion und wird behandelt.",
    prevention: [
      "Impfung bei der Geburt und im Kindesalter",
      "Screening in der Schwangerschaft",
      "Sterile Instrumente, Einwegspritzen, Blutspendetests",
    ],
    riskGroup: 3,
    riskGroupNote: "Risikogruppe 3 (**): keine Übertragung über die Luft.",
    notifiable: true,
    cancers: ["Hepatozelluläres Karzinom (Leberkrebs)"],
    relatedIds: ["hepatitis-c", "hiv"],
    confidence: "mittel",
    sourceIds: ["who-hepatitis", "gbd"],
  },
  {
    id: "hepatitis-c",
    name: "Hepatitis C",
    kind: "virus",
    agent: "Hepatitis-C-Virus (HCV)",
    disease: "Leberentzündung, Leberzirrhose, Leberkrebs",
    spread: "weltweit",
    summary:
      "Der einzige chronische Virusinfekt auf dieser Liste, der sich heilen lässt: Seit 2014 beseitigen Tabletten über acht bis zwölf Wochen das Virus bei über 95 Prozent der Behandelten. Trotzdem sterben jährlich rund 242.000 Menschen daran, weil die meisten der 50 Millionen Infizierten nichts von ihrer Infektion wissen oder sich die Therapie nicht leisten können.",
    deathsPerYear: rng(200_000, 242_000, 300_000),
    deathsYear: "2022",
    regions: [
      { name: "Östliches Mittelmeer", share: 0.25, note: "Ägypten hatte die höchste Rate weltweit – durch Massenbehandlungen mit unsterilen Spritzen gegen Bilharziose; eine nationale Kampagne hat sie seit 2018 drastisch gesenkt" },
      { name: "Europa und Zentralasien", share: 0.22, note: "Vor allem über Drogenkonsum mit gemeinsam benutzten Spritzen" },
      { name: "Westpazifik", share: 0.2 },
      { name: "Südostasien", share: 0.16 },
      { name: "Afrika", share: 0.11 },
      { name: "Amerika", share: 0.06 },
    ],
    transmission: ["blut"],
    transmissionNote:
      "Fast ausschließlich über Blut: gemeinsam benutzte Spritzen, unsterile medizinische Instrumente, Bluttransfusionen vor Einführung der Tests, Tätowierungen in schlechten Bedingungen. Sexuelle Übertragung ist selten, von Mutter zu Kind möglich, aber unwahrscheinlich.",
    cfr: { low: 0, high: 20 },
    cfrNote:
      "Rund 30 Prozent der Infizierten werden spontan gesund; bei den übrigen entwickeln 15 bis 30 Prozent über 20 Jahre eine Zirrhose.",
    incubation: "2 Wochen bis 6 Monate; meist ohne Beschwerden",
    reservoir: "Der Mensch.",
    vaccine: "Keiner. Das Virus verändert sich zu schnell.",
    treatment:
      "Direkt antiviral wirkende Tabletten über 8 bis 12 Wochen, Heilungsrate über 95 Prozent. Generika haben den Preis in vielen Ländern auf unter 100 Dollar gesenkt.",
    prevention: [
      "Sterile Einwegspritzen, Spritzentauschprogramme",
      "Testen von Blutprodukten",
      "Testen und behandeln – die WHO will Hepatitis C bis 2030 eliminieren",
    ],
    riskGroup: 3,
    riskGroupNote: "Risikogruppe 3 (**): keine Übertragung über die Luft.",
    notifiable: true,
    cancers: ["Hepatozelluläres Karzinom (Leberkrebs)"],
    relatedIds: ["hepatitis-b", "hiv"],
    confidence: "mittel",
    sourceIds: ["who-hepatitis", "gbd"],
  },
  {
    id: "masern",
    name: "Masern",
    kind: "virus",
    agent: "Masernvirus (Morbillivirus)",
    disease: "Masern",
    spread: "weltweit",
    summary:
      "Das ansteckendste bekannte Virus: Ein Erkrankter steckt in einer ungeschützten Bevölkerung 12 bis 18 weitere Menschen an, und die Viren bleiben nach dem Verlassen des Raums noch bis zu zwei Stunden in der Luft. Masern sind keine harmlose Kinderkrankheit – sie löschen das Immungedächtnis für Jahre aus und töteten 2023 geschätzt 107.500 Menschen, fast alle Kinder unter fünf Jahren. Zwei Impfdosen schützen fast vollständig.",
    deathsPerYear: rng(76_000, 107_500, 140_000),
    deathsYear: "2023",
    deathsNote:
      "Vor Einführung der Impfung starben jährlich über 2,6 Millionen Menschen. Zwischen 2000 und 2023 haben Impfungen geschätzt 60 Millionen Todesfälle verhindert. Seit 2021 steigen die Fallzahlen wieder, weil in der Pandemie Impfkampagnen ausfielen.",
    regions: [
      { name: "Afrika", share: 0.47, note: "Höchste Zahl an Todesfällen; große Ausbrüche in der DR Kongo, Nigeria und Äthiopien" },
      { name: "Östliches Mittelmeer", share: 0.24, note: "Afghanistan, Jemen, Pakistan – Konfliktgebiete mit zerstörter Gesundheitsversorgung" },
      { name: "Südostasien", share: 0.2, note: "Indien hat die Sterblichkeit durch Kampagnen stark gesenkt" },
      { name: "Westpazifik", share: 0.05 },
      { name: "Europa und Amerika", share: 0.04, note: "Wenige Todesfälle, aber wachsende Ausbrüche in Impflücken" },
    ],
    transmission: ["aerosol", "troepfchen"],
    transmissionNote:
      "Durch die Luft. Die Viren schweben nach Husten oder Niesen bis zu zwei Stunden im Raum; wer ungeschützt in diesen Raum kommt, steckt sich mit über 90-prozentiger Wahrscheinlichkeit an. Ansteckend ist man schon vier Tage, bevor der Hautausschlag erscheint.",
    r0: { low: 12, high: 18 },
    r0Note:
      "Der höchste Wert aller hier aufgeführten Erreger. Deshalb braucht Herdenschutz eine Impfquote von mindestens 95 Prozent – jede Lücke füllt sich mit einem Ausbruch.",
    cfr: { low: 0.1, high: 10 },
    cfrNote:
      "In Ländern mit guter Versorgung 0,1 bis 0,2 Prozent, in Flüchtlingslagern und bei Mangelernährung bis zu 10 Prozent. Dazu kommt die SSPE, eine immer tödliche Hirnentzündung, die Jahre nach der Erkrankung ausbricht.",
    incubation: "7 bis 21 Tage, meist 10 bis 14",
    contagious: "Vier Tage vor bis vier Tage nach Ausbruch des Ausschlags.",
    reservoir: "Nur der Mensch – deshalb wäre eine Ausrottung wie bei den Pocken grundsätzlich möglich.",
    vaccine:
      "Lebendimpfstoff, meist als Masern-Mumps-Rubella-Kombination; zwei Dosen schützen rund 97 Prozent lebenslang. In Deutschland gilt seit 2020 eine Nachweispflicht für Kita und Schule.",
    treatment: "Keine ursächliche Behandlung; Vitamin A senkt die Sterblichkeit bei Kindern.",
    prevention: [
      "Impfquote über 95 Prozent mit zwei Dosen",
      "Nachholimpfungen nach Ausbrüchen und in Krisengebieten",
      "Schnelle Riegelungsimpfung bei Kontaktpersonen (wirkt bis 72 Stunden nach Kontakt)",
    ],
    riskGroup: 2,
    notifiable: true,
    confidence: "mittel",
    sourceIds: ["who-measles", "gbd"],
  },
  {
    id: "tollwut",
    name: "Tollwut",
    aliases: ["Rabies", "Lyssa"],
    kind: "virus",
    agent: "Rabiesvirus (Lyssavirus)",
    disease: "Tollwut: Hirnentzündung",
    spread: "regional",
    summary:
      "Die Krankheit mit der höchsten Sterblichkeit überhaupt: Sobald die ersten Symptome auftreten, ist sie praktisch immer tödlich – es gibt eine Handvoll dokumentierter Überlebender. Gleichzeitig ist sie vollständig vermeidbar: Eine Impfserie direkt nach dem Biss verhindert den Ausbruch zuverlässig. Rund 59.000 Menschen sterben jährlich, 99 Prozent nach Hundebissen, fast alle in Asien und Afrika, viele davon Kinder.",
    deathsPerYear: rng(25_000, 59_000, 159_000),
    deathsYear: "Modellschätzung",
    deathsNote:
      "Die weite Spanne zeigt, wie schlecht Tollwut erfasst ist: Viele Todesfälle in ländlichen Regionen werden nie gemeldet. Rund 40 Prozent der Betroffenen sind Kinder unter 15 Jahren.",
    regions: [
      { name: "Südostasien", share: 0.6, note: "Indien allein geschätzt 20.000 Tote pro Jahr" },
      { name: "Afrika", share: 0.36, note: "Rund 21.000 Tote; kaum Zugang zur Impfung nach dem Biss" },
      { name: "Westpazifik und Ostasien", share: 0.03, note: "Philippinen, Indonesien, China" },
      { name: "Amerika", share: 0.01, note: "Durch Hundeimpfkampagnen fast verschwunden; verbleibende Fälle meist nach Fledermauskontakt" },
      { name: "Europa", share: null, note: "Nur Einzelfälle, meist nach Reisen; Deutschland ist seit 2008 frei von terrestrischer Tollwut" },
    ],
    transmission: ["tier"],
    transmissionNote:
      "Über den Speichel infizierter Tiere, meist durch einen Biss, seltener durch Kratzer oder Speichel auf Schleimhäuten. Überträger sind vor allem Haushunde, dazu Fledermäuse, Füchse, Waschbären, Schakale und Katzen. Von Mensch zu Mensch wird Tollwut praktisch nicht übertragen.",
    cfr: { low: 99.9, high: 100 },
    cfrNote:
      "Nach Ausbruch der Symptome gilt Tollwut als unheilbar. Weltweit sind weniger als 20 Überlebende dokumentiert, die meisten mit schweren Hirnschäden.",
    incubation:
      "1 bis 3 Monate, in Einzelfällen wenige Tage bis über ein Jahr – abhängig davon, wie weit die Bissstelle vom Gehirn entfernt ist.",
    reservoir: "Haushunde (99 Prozent der menschlichen Fälle), Fledermäuse, Füchse, Waschbären, Schakale, Mungos.",
    vaccine:
      "Sehr wirksam, sowohl vorbeugend als auch nach dem Biss. Die Impfung von Hunden ist der entscheidende Hebel: Ab einer Durchimpfung von 70 Prozent bricht die Übertragung zusammen.",
    treatment:
      "Nach einem Biss sofort die Wunde 15 Minuten mit Seife auswaschen, dann Impfserie und bei schweren Bissen Immunglobulin. Nach Symptombeginn gibt es keine wirksame Behandlung.",
    prevention: [
      "Massenimpfung von Hunden – die WHO will damit die Tollwuttoten durch Hunde bis 2030 auf null bringen",
      "Impfstoff und Immunglobulin in ländlichen Gesundheitsposten verfügbar machen",
      "Kinder lehren, Straßenhunde zu meiden und jeden Biss zu melden",
      "Keine Fledermäuse mit bloßen Händen anfassen",
    ],
    riskGroup: 3,
    riskGroupNote: "Risikogruppe 3 (**): keine Übertragung über die Luft.",
    notifiable: true,
    animalIds: ["hund", "fledermaeuse", "wildtiertollwut"],
    confidence: "niedrig",
    sourceIds: ["who-rabies", "gbd"],
  },
  {
    id: "dengue",
    name: "Dengue",
    aliases: ["Dengue-Fieber", "Knochenbrecherfieber"],
    kind: "virus",
    agent: "Dengue-Virus, Serotypen 1 bis 4",
    disease: "Dengue-Fieber, schweres Dengue",
    spread: "regional",
    summary:
      "Die sich am schnellsten ausbreitende durch Mücken übertragene Viruserkrankung: Die Fälle haben sich in zwei Jahrzehnten vervielfacht, 2024 wurden über 14 Millionen gemeldet. Rund die Hälfte der Weltbevölkerung lebt heute in Gebieten, in denen die Tigermücke Dengue übertragen kann – mit dem Klima wandert die Grenze nach Norden, bis Südeuropa. Eine zweite Infektion mit einem anderen Serotyp verläuft oft schwerer als die erste.",
    deathsPerYear: rng(20_000, 36_000, 50_000),
    deathsYear: "2019 (Modellschätzung)",
    deathsNote:
      "Gemeldet werden deutlich weniger Todesfälle (2024 über 10.000), weil viele Länder nur Krankenhausfälle erfassen. Geschätzt werden 100 bis 400 Millionen Infektionen pro Jahr, von denen die meisten ohne Beschwerden verlaufen.",
    regions: [
      { name: "Südostasien", share: 0.35, note: "Indonesien, Vietnam, Philippinen, Indien" },
      { name: "Amerika", share: 0.3, note: "2024 ein Rekordjahr mit über 12 Millionen Fällen, vor allem Brasilien und Argentinien" },
      { name: "Westpazifik", share: 0.2 },
      { name: "Afrika", share: 0.12, note: "Vermutlich stark unterschätzt, weil Fieber oft als Malaria behandelt wird" },
      { name: "Europa", share: 0.01, note: "Erste örtliche Übertragungen in Frankreich, Italien und Spanien" },
    ],
    transmission: ["vektor"],
    transmissionNote:
      "Durch tagaktive Mücken der Gattung Aedes, vor allem die Gelbfiebermücke und die Asiatische Tigermücke. Sie brüten in kleinsten Wasseransammlungen in Siedlungen: Reifen, Blumentöpfe, Regentonnen, Dachrinnen. Von Mensch zu Mensch ist Dengue nicht übertragbar; die Mücke ist zwingend dazwischen.",
    cfr: { low: 0.01, high: 20 },
    cfrNote:
      "Die meisten Infektionen verlaufen mild. Schweres Dengue mit Kreislaufversagen endet bei guter intensivmedizinischer Betreuung in unter 1 Prozent, unbehandelt in bis zu 20 Prozent der Fälle tödlich.",
    incubation: "4 bis 10 Tage",
    contagious: "Nicht direkt ansteckend; Mücken können den Erreger etwa 4 bis 5 Tage nach Fieberbeginn aufnehmen.",
    reservoir: "Mensch und Aedes-Mücken; in Waldgebieten auch Affen.",
    vaccine:
      "Zwei Impfstoffe zugelassen. Der ältere wird nur für bereits Infizierte empfohlen, weil er bei Erstinfizierten das Risiko eines schweren Verlaufs erhöht; ein neuerer ist breiter einsetzbar.",
    treatment:
      "Keine ursächliche Therapie; entscheidend ist der kontrollierte Flüssigkeitsausgleich. Entzündungshemmer wie Acetylsalicylsäure sind wegen der Blutungsneigung gefährlich.",
    prevention: [
      "Brutstätten beseitigen: offene Wasserbehälter abdecken, Reifen und Schrott entfernen",
      "Mückenschutz am Tag, weil Aedes tagaktiv ist",
      "Wolbachia-Bakterien in Mücken aussetzen – in Yogyakarta und Niterói sanken die Fälle um bis zu 77 Prozent",
    ],
    riskGroup: 3,
    riskGroupNote: "Risikogruppe 3 (**): keine Übertragung über die Luft.",
    notifiable: true,
    relatedIds: ["gelbfieber"],
    animalIds: ["aedes"],
    confidence: "niedrig",
    sourceIds: ["who-dengue", "gbd", "who-vector"],
  },
  {
    id: "gelbfieber",
    name: "Gelbfieber",
    kind: "virus",
    agent: "Gelbfiebervirus (Flavivirus)",
    disease: "Gelbfieber",
    spread: "regional",
    summary:
      "Eine Krankheit, die den Bau des Panamakanals fast zum Scheitern brachte und gegen die es seit 1937 einen der besten Impfstoffe der Medizin gibt: eine Dosis, lebenslanger Schutz. Trotzdem sterben jährlich zehntausende Menschen, weil die Impfung die Bevölkerung in Westafrika und im Amazonasgebiet nicht erreicht. Das Virus zirkuliert zwischen Affen und Mücken im Regenwald und bricht von dort immer wieder in Städte ein.",
    deathsPerYear: rng(29_000, 45_000, 60_000),
    deathsYear: "Modellschätzung",
    deathsNote:
      "Die WHO geht von 84.000 bis 170.000 schweren Erkrankungen und 29.000 bis 60.000 Todesfällen pro Jahr aus; gemeldet wird nur ein Bruchteil.",
    regions: [
      { name: "West- und Zentralafrika", share: 0.9, note: "Nigeria, Angola, DR Kongo, Uganda; 90 Prozent aller Fälle" },
      { name: "Südamerika", share: 0.1, note: "Brasilien, Peru, Bolivien, Kolumbien; Ausbruch 2016–2018 in Brasilien mit über 2.000 Fällen" },
      { name: "Asien", share: null, note: "Bisher nie aufgetreten, obwohl geeignete Mücken vorhanden sind – eines der Rätsel der Epidemiologie" },
    ],
    transmission: ["vektor"],
    transmissionNote:
      "Durch Aedes- und Haemagogus-Mücken. Im Regenwald zirkuliert das Virus zwischen Affen und Mücken; wer dort arbeitet, bringt es in Dörfer und Städte, wo die Gelbfiebermücke es von Mensch zu Mensch weiterträgt. In dicht besiedelten Städten kann daraus eine explosive Epidemie werden.",
    cfr: { low: 30, high: 60 },
    cfrNote:
      "Die meisten Infektionen verlaufen mild. Bei den etwa 15 Prozent, die in die zweite, toxische Phase mit Gelbsucht und Blutungen eintreten, sterben 30 bis 60 Prozent.",
    incubation: "3 bis 6 Tage",
    reservoir: "Affen im Regenwald Afrikas und Südamerikas, dazu Mücken (Eier überdauern Trockenzeiten).",
    vaccine:
      "Lebendimpfstoff seit 1937; eine Dosis schützt lebenslang. Für die Einreise in viele Länder vorgeschrieben – die einzige Impfung mit internationaler Impfpflicht nach den Gesundheitsvorschriften.",
    treatment: "Keine ursächliche Behandlung, nur Intensivmedizin.",
    prevention: [
      "Routineimpfung von Kindern in Gelbfieberländern, Vorratshaltung für Ausbrüche",
      "Impfnachweis bei Reisen zwischen Risikoregionen",
      "Mückenbekämpfung in Städten, Überwachung von Affensterben als Frühwarnzeichen",
    ],
    riskGroup: 3,
    notifiable: true,
    relatedIds: ["dengue"],
    animalIds: ["aedes"],
    confidence: "niedrig",
    sourceIds: ["who-yellowfever", "who-vector"],
  },
  {
    id: "rotavirus",
    name: "Rotavirus",
    kind: "virus",
    agent: "Rotavirus A",
    disease: "Schwerer Durchfall bei Kleinkindern",
    spread: "weltweit",
    summary:
      "Vor Einführung der Impfung erkrankte praktisch jedes Kind in den ersten fünf Lebensjahren an Rotaviren, und rund 500.000 starben jährlich an Austrocknung. Die Schluckimpfung hat diese Zahl mehr als halbiert. Der Erreger ist extrem ansteckend und so widerstandsfähig, dass Hygiene allein ihn nicht aufhält – auch in Ländern mit sauberem Wasser erkranken alle Kinder.",
    deathsPerYear: rng(100_000, 128_500, 160_000),
    deathsYear: "2016",
    deathsNote:
      "Rückgang von geschätzt 528.000 Todesfällen im Jahr 2000 auf rund 128.500 im Jahr 2016, vor allem durch die Impfung. Fast alle Opfer sind Kinder unter fünf Jahren.",
    regions: [
      { name: "Afrika südlich der Sahara", share: 0.55, note: "Nigeria, DR Kongo, Äthiopien und Indien tragen über die Hälfte aller Todesfälle" },
      { name: "Südasien", share: 0.3, note: "Indien hat die Impfung 2016 ins Routineprogramm aufgenommen" },
      { name: "Südostasien und Westpazifik", share: 0.1 },
      { name: "Übrige Welt", share: 0.05, note: "In Hocheinkommensländern vor allem Krankenhauseinweisungen, kaum Todesfälle" },
    ],
    transmission: ["kontakt", "wasser-nahrung"],
    transmissionNote:
      "Über Stuhl an Händen, Spielzeug und Flächen, in Krippen und Kinderkliniken. Schon wenige Viruspartikel genügen, und sie überleben Stunden auf Händen und Tage auf Oberflächen. Gewöhnliche Desinfektionsmittel wirken schlecht.",
    cfr: { low: 0.1, high: 5 },
    cfrNote:
      "Mit Trinklösung und Infusionen überleben fast alle Kinder. Tödlich wird die Erkrankung dort, wo eine Klinik zu weit entfernt ist.",
    incubation: "1 bis 3 Tage",
    contagious: "Von kurz vor Beginn bis etwa 8 Tage nach Ende des Durchfalls; bei Immunschwäche länger.",
    reservoir: "Der Mensch, vor allem Kleinkinder.",
    vaccine:
      "Mehrere Schluckimpfstoffe, in über 120 Ländern im Routineprogramm; in Deutschland empfohlen ab der sechsten Lebenswoche.",
    treatment: "Orale Rehydratationslösung mit Zink; bei schwerer Austrocknung Infusionen.",
    prevention: [
      "Schluckimpfung im ersten Lebenshalbjahr",
      "Trinklösung in jedem Haushalt und Gesundheitsposten verfügbar machen",
      "Stillen senkt das Risiko schwerer Verläufe",
    ],
    riskGroup: 2,
    notifiable: true,
    relatedIds: ["e-coli", "cholera"],
    confidence: "niedrig",
    sourceIds: ["gbd", "who-diarrhoea"],
  },
  {
    id: "ebola",
    name: "Ebola",
    kind: "virus",
    agent: "Zaire ebolavirus und vier weitere Arten",
    disease: "Ebolafieber (virales hämorrhagisches Fieber)",
    spread: "ausbrueche",
    summary:
      "Der Erreger, der zum Symbol der tödlichen Seuche wurde: Bis zu 90 Prozent der Erkrankten sterben, und die Pflege der Kranken ist der gefährlichste Teil der Übertragungskette. Gerade diese hohe Sterblichkeit begrenzt die Ausbreitung – wer so schnell so schwer krank wird, reist nicht weit. Seit 2019 gibt es einen wirksamen Impfstoff und erstmals Medikamente, die die Sterblichkeit deutlich senken.",
    deathsPerYear: null,
    deathsYear: "Nur in Ausbruchsjahren",
    deathsNote:
      "Zwischen den Ausbrüchen gibt es keine Fälle; ein Jahresmittel wäre irreführend. Seit der Entdeckung 1976 sind in allen Ausbrüchen zusammen rund 15.300 Menschen gestorben, über zwei Drittel davon in Westafrika 2014 bis 2016.",
    regions: [
      { name: "Zentralafrika", share: null, note: "DR Kongo (15 Ausbrüche seit 1976), Gabun, Republik Kongo, Südsudan, Uganda" },
      { name: "Westafrika", share: null, note: "Guinea, Liberia, Sierra Leone: der Ausbruch 2014–2016 mit 11.325 Todesfällen" },
      { name: "Übrige Welt", share: null, note: "Einzelne eingeschleppte Fälle in Nigeria, Mali, Spanien, USA und Großbritannien; keine größeren Ketten" },
    ],
    transmission: ["kontakt", "tier"],
    transmissionNote:
      "Durch direkten Kontakt mit Blut, Erbrochenem, Stuhl oder anderen Körperflüssigkeiten Erkrankter und mit Verstorbenen. Besonders gefährlich sind Pflege ohne Schutzausrüstung und traditionelle Waschungen der Toten; in Westafrika infizierten sich hunderte Pflegekräfte. Der erste Fall eines Ausbruchs geht meist auf Kontakt mit Fledermäusen oder Buschfleisch zurück. Über die Luft wird Ebola nicht übertragen.",
    r0: { low: 1.5, high: 2.5 },
    r0Note:
      "Niedriger als bei Grippe oder Masern. Ausbrüche wachsen trotzdem schnell, wenn Pflege und Beerdigungen ohne Schutz stattfinden – und brechen zusammen, sobald beides geregelt ist.",
    cfr: { low: 25, high: 90 },
    cfrNote:
      "Je nach Virusart und Versorgung. Mit Antikörpertherapie und Intensivmedizin sank die Sterblichkeit in der DR Kongo auf unter 30 Prozent, bei früher Behandlung noch darunter.",
    incubation: "2 bis 21 Tage",
    contagious: "Erst ab Beginn der Symptome; Überlebende können das Virus monatelang in Samenflüssigkeit und Augeninnenraum tragen.",
    reservoir: "Flughunde gelten als wahrscheinliches Reservoir; Affen und Antilopen erkranken ebenfalls.",
    vaccine:
      "Zwei Impfstoffe gegen Zaire ebolavirus seit 2019/2020 zugelassen; sie werden im Ring um Erkrankte herum eingesetzt und haben Ausbrüche messbar verkürzt.",
    treatment:
      "Zwei monoklonale Antikörperpräparate sind wirksam; dazu Flüssigkeits- und Elektrolytausgleich und Intensivmedizin.",
    prevention: [
      "Behandlungszentren mit Schutzausrüstung und Schleusen, damit Pflege nicht tötet",
      "Sichere, würdevolle Beerdigungen",
      "Ringimpfung von Kontaktpersonen und Gesundheitspersonal",
      "Kontaktverfolgung; kein Buschfleisch und kein Umgang mit kranken Wildtieren",
    ],
    riskGroup: 4,
    notifiable: true,
    outbreaks: [
      "2014–2016 Westafrika: 28.646 Fälle und 11.325 Tote in Guinea, Liberia und Sierra Leone – der größte Ausbruch",
      "2018–2020 Nordkivu, DR Kongo: 3.470 Fälle und 2.287 Tote, erstmals mit Impfung und Medikamenten, aber in einem Kriegsgebiet",
      "1976 Yambuku, Zaire: 318 Fälle, 280 Tote; der Fluss Ebola gibt dem Virus den Namen",
    ],
    relatedIds: ["marburg", "lassa"],
    animalIds: ["fledermaeuse"],
    confidence: "mittel",
    sourceIds: ["who-ebola", "who-outbreaks"],
  },
  {
    id: "marburg",
    name: "Marburgvirus",
    kind: "virus",
    agent: "Marburg marburgvirus",
    disease: "Marburgfieber (virales hämorrhagisches Fieber)",
    spread: "ausbrueche",
    summary:
      "Der nahe Verwandte des Ebolavirus und das einzige Virus der Risikogruppe 4, das in Deutschland entdeckt wurde: 1967 erkrankten in Marburg, Frankfurt und Belgrad 31 Labormitarbeiter, die mit Nierenzellen afrikanischer Grünmeerkatzen arbeiteten, sieben starben. Bis heute gibt es weder Impfstoff noch zugelassene Behandlung; in Ausbrüchen stirbt bis zu 88 Prozent der Erkrankten.",
    deathsPerYear: null,
    deathsYear: "Nur in Ausbruchsjahren",
    deathsNote:
      "Seit 1967 sind in allen bekannten Ausbrüchen zusammen weniger als 500 Menschen gestorben – aber in einzelnen Ausbrüchen starben fast alle Erkrankten.",
    regions: [
      { name: "Zentral- und Ostafrika", share: null, note: "Angola, DR Kongo, Uganda, Kenia, Tansania, Ruanda, Äquatorialguinea, Ghana, Guinea" },
      { name: "Europa", share: null, note: "1967 Marburg, Frankfurt und Belgrad: Laborinfektionen über importierte Affen" },
    ],
    transmission: ["kontakt", "tier"],
    transmissionNote:
      "Wie bei Ebola über Körperflüssigkeiten Erkrankter und Verstorbener. Die ersten Fälle eines Ausbruchs stehen oft in Verbindung mit längeren Aufenthalten in Höhlen und Bergwerken, in denen Nilflughunde leben.",
    r0: { low: 1.2, high: 1.9 },
    cfr: { low: 24, high: 88 },
    cfrNote:
      "Über alle Ausbrüche gemittelt etwa 50 Prozent; in Angola 2005 starben 227 von 252 Erkrankten.",
    incubation: "2 bis 21 Tage",
    reservoir: "Nilflughund (Rousettus aegyptiacus), ein höhlenbewohnender Flughund.",
    vaccine: "Keiner zugelassen; Kandidaten wurden in den Ausbrüchen 2023 und 2024 erstmals erprobt.",
    treatment: "Keine zugelassene Behandlung; Flüssigkeitsausgleich und Intensivmedizin.",
    prevention: [
      "Schutzausrüstung in Behandlungszentren, sichere Beerdigungen",
      "Kontaktverfolgung über 21 Tage",
      "Schutzmaßnahmen für Bergleute und Höhlenforscher in Flughundhöhlen",
    ],
    riskGroup: 4,
    notifiable: true,
    outbreaks: [
      "1967 Marburg, Frankfurt, Belgrad: 31 Erkrankte, 7 Tote – die Entdeckung des Virus",
      "2004/05 Uíge, Angola: 252 Fälle, 227 Tote – der tödlichste Ausbruch",
      "2024/25 Ruanda: 66 Fälle, 15 Tote; erstmals Impfstoffkandidaten im Einsatz",
    ],
    relatedIds: ["ebola", "lassa"],
    animalIds: ["fledermaeuse"],
    confidence: "mittel",
    sourceIds: ["who-marburg", "who-outbreaks"],
  },
  {
    id: "lassa",
    name: "Lassavirus",
    kind: "virus",
    agent: "Lassa mammarenavirus",
    disease: "Lassafieber",
    spread: "regional",
    summary:
      "Das hämorrhagische Fieber, das in Westafrika jedes Jahr zur Trockenzeit wiederkehrt – anders als Ebola nicht in seltenen Ausbrüchen, sondern dauerhaft. Übertragen wird es nicht von Mensch zu Mensch, sondern über eine Hausratte, die in Vorratskammern Urin und Kot hinterlässt. Geschätzt erkranken 100.000 bis 300.000 Menschen jährlich, rund 5.000 sterben.",
    deathsPerYear: rng(3_000, 5_000, 10_000),
    deathsYear: "Grobe Schätzung",
    deathsNote:
      "Die Schätzung stammt aus älteren Arbeiten und ist unsicher; gemeldet werden nur die Fälle, die eine Klinik erreichen. Nigeria meldet in jeder Saison mehrere hundert bestätigte Fälle mit einer Sterblichkeit um 18 Prozent.",
    regions: [
      { name: "Nigeria", share: 0.6, note: "Jährliche Saison von Dezember bis April, Schwerpunkt Edo und Ondo" },
      { name: "Sierra Leone, Liberia, Guinea", share: 0.3, note: "Mano-Fluss-Region; entdeckt wurde das Virus 1969 in Lassa im Nordosten Nigerias" },
      { name: "Benin, Ghana, Togo, Mali", share: 0.1 },
      { name: "Europa und Nordamerika", share: null, note: "Einzelne eingeschleppte Fälle bei Reisenden, darunter 2016 ein Todesfall in Köln" },
    ],
    transmission: ["tier", "kontakt"],
    transmissionNote:
      "Über Urin und Kot der Natal-Vielzitzenmaus, die in Häusern und Vorratsräumen lebt: durch verunreinigte Lebensmittel, Staub beim Fegen und beim Zubereiten der Tiere als Nahrung. Von Mensch zu Mensch nur über Körperflüssigkeiten, vor allem im Krankenhaus ohne Schutzausrüstung.",
    cfr: { low: 1, high: 20 },
    cfrNote:
      "Über alle Infektionen gerechnet rund 1 Prozent, weil 80 Prozent mild verlaufen. Bei Krankenhausfällen liegt die Sterblichkeit um 15 bis 20 Prozent, bei Schwangeren im letzten Drittel deutlich höher. Ein Viertel der Überlebenden bleibt dauerhaft schwerhörig.",
    incubation: "2 bis 21 Tage",
    reservoir: "Natal-Vielzitzenmaus (Mastomys natalensis), eine der häufigsten Nagetiere Afrikas.",
    vaccine: "Keiner zugelassen; Kandidaten in klinischen Studien.",
    treatment:
      "Ein antivirales Mittel wird früh eingesetzt, die Wirksamkeit ist nicht gut belegt; dazu Intensivmedizin.",
    prevention: [
      "Vorräte in verschlossenen Behältern, Ratten aus Wohnräumen fernhalten",
      "Keine Nagetiere als Nahrung zubereiten",
      "Schutzausrüstung in Kliniken der Endemiegebiete",
    ],
    riskGroup: 4,
    notifiable: true,
    relatedIds: ["ebola", "marburg"],
        confidence: "sehr-niedrig",
    sourceIds: ["who-lassa", "who-outbreaks"],
  },
  {
    id: "pocken",
    name: "Pocken",
    aliases: ["Variola", "Blattern"],
    kind: "virus",
    agent: "Variola virus",
    disease: "Pocken",
    spread: "ausgerottet",
    summary:
      "Der einzige Erreger einer menschlichen Krankheit, den die Menschheit vollständig beseitigt hat – und vermutlich der tödlichste in der Geschichte: Allein im 20. Jahrhundert starben schätzungsweise 300 Millionen Menschen an Pocken. Der letzte natürliche Fall trat 1977 in Somalia auf, 1980 erklärte die WHO die Welt für pockenfrei. Übrig sind zwei offiziell gemeldete Laborbestände in den USA und Russland.",
    deathsPerYear: rng(0, 0, 0),
    deathsYear: "seit 1978",
    deathsNote:
      "Letzter natürlicher Fall Oktober 1977 in Merka, Somalia. 1978 starb in Birmingham eine Fotografin nach einem Laborunfall. Vor der Ausrottung starben jährlich rund 2 Millionen Menschen; im 20. Jahrhundert insgesamt etwa 300 Millionen.",
    regions: [
      { name: "Weltweit", share: null, note: "Bis in die 1950er Jahre auf allen bewohnten Kontinenten; zuletzt Horn von Afrika und Südasien" },
    ],
    transmission: ["troepfchen", "kontakt", "aerosol"],
    transmissionNote:
      "Von Mensch zu Mensch durch Tröpfchen im engen Kontakt und über Krusten in Kleidung und Bettzeug. Weil der Mensch das einzige Reservoir war und Erkrankte durch den typischen Ausschlag sofort erkennbar wurden, ließ sich jede Kette durch Impfung der Umgebung unterbrechen – die Strategie, die zur Ausrottung führte.",
    r0: { low: 3.5, high: 6 },
    cfr: { low: 1, high: 30 },
    cfrNote:
      "Variola major etwa 30 Prozent, die mildere Variola minor rund 1 Prozent. Überlebende blieben häufig durch Narben entstellt oder erblindeten.",
    incubation: "7 bis 19 Tage, meist 10 bis 14",
    contagious: "Von Beginn des Ausschlags bis zum Abfallen der letzten Kruste.",
    reservoir: "Ausschließlich der Mensch – die Voraussetzung dafür, dass die Ausrottung gelingen konnte.",
    vaccine:
      "Der erste Impfstoff der Medizingeschichte: Edward Jenner nutzte 1796 Kuhpocken. Heute gibt es moderne Impfstoffe, die auch gegen Affenpocken eingesetzt werden; Vorräte liegen für den Notfall bereit.",
    treatment: "Antivirale Mittel sind inzwischen zugelassen, aber nie an Pockenkranken geprüft worden.",
    prevention: [
      "Ausgerottet durch Ringimpfung: jeden Fall finden, die Umgebung impfen",
      "Nur noch zwei autorisierte Laborbestände, überwacht von der WHO",
      "Impfstoff- und Medikamentenvorräte als Vorsorge",
    ],
    riskGroup: 4,
    notifiable: true,
    outbreaks: [
      "1520 Mexiko: Die mit den Spaniern eingeschleppten Pocken töten einen großen Teil der indigenen Bevölkerung – ein entscheidender Faktor beim Untergang des Aztekenreichs",
      "1967: Zu Beginn der WHO-Kampagne erkranken jährlich noch 10 bis 15 Millionen Menschen in 31 Ländern",
      "8. Mai 1980: Die Weltgesundheitsversammlung erklärt die Pocken für ausgerottet",
    ],
    relatedIds: ["masern"],
    confidence: "hoch",
    sourceIds: ["who-smallpox", "fenner-1988"],
  },
  {
    id: "hpv",
    name: "Humane Papillomviren",
    aliases: ["HPV"],
    kind: "virus",
    agent: "Humanes Papillomvirus, vor allem Typ 16 und 18",
    disease: "Gebärmutterhalskrebs und weitere Karzinome",
    spread: "weltweit",
    summary:
      "Fast jeder sexuell aktive Mensch infiziert sich im Laufe des Lebens mit HPV, und meist verschwindet die Infektion von selbst. Bleibt sie bestehen, kann sie Jahrzehnte später Krebs auslösen: HPV verursacht praktisch jeden Gebärmutterhalskrebs und damit rund 350.000 Todesfälle pro Jahr. Es ist die erste Krebsart, deren Ausrottung die WHO zum Ziel erklärt hat – weil Impfung und Vorsorge sie verhindern können.",
    deathsPerYear: rng(330_000, 390_000, 440_000),
    deathsYear: "2022",
    deathsNote:
      "348.000 Todesfälle durch Gebärmutterhalskrebs, dazu rund 40.000 durch HPV-bedingte Karzinome an Rachen, Anus, Penis, Vulva und Vagina. Australien könnte als erstes Land Gebärmutterhalskrebs bis etwa 2035 eliminieren.",
    regions: [
      { name: "Afrika südlich der Sahara", share: 0.35, note: "Höchste Sterblichkeit weltweit; HIV erhöht das Risiko um das Sechsfache" },
      { name: "Südasien", share: 0.26, note: "Indien allein rund 80.000 Todesfälle pro Jahr" },
      { name: "Südostasien und Westpazifik", share: 0.17 },
      { name: "Lateinamerika und Karibik", share: 0.11 },
      { name: "Europa und Nordamerika", share: 0.08, note: "Niedrig durch Krebsvorsorge; sinkt weiter mit der Impfung" },
      { name: "Nordafrika und Nahost", share: 0.03 },
    ],
    transmission: ["sexuell", "kontakt"],
    transmissionNote:
      "Durch Haut- und Schleimhautkontakt beim Geschlechtsverkehr, auch ohne Eindringen; Kondome schützen nur teilweise. Die Infektion verläuft ohne Beschwerden, weshalb kaum jemand weiß, dass er sie hatte.",
    cfr: { low: 0, high: 1 },
    cfrNote:
      "Über 90 Prozent der Infektionen heilen innerhalb von zwei Jahren von selbst. Nur eine langjährig bestehende Infektion mit einem Hochrisikotyp führt über Vorstufen zu Krebs – ein Weg, der 15 bis 30 Jahre dauert und in dem die Vorsorge ihn unterbrechen kann.",
    incubation: "Jahre bis Jahrzehnte bis zur Krebsentstehung",
    reservoir: "Der Mensch.",
    vaccine:
      "Seit 2006; schützt vor den wichtigsten Hochrisikotypen und wirkt am besten vor dem ersten Geschlechtsverkehr. In Deutschland für Mädchen und Jungen von 9 bis 14 Jahren empfohlen.",
    treatment:
      "Gegen das Virus selbst gibt es keine Behandlung. Krebsvorstufen am Gebärmutterhals lassen sich entfernen, bevor Krebs entsteht.",
    prevention: [
      "Impfung von Mädchen und Jungen vor dem ersten Geschlechtsverkehr",
      "HPV-Test als Krebsvorsorge ab 30 – sicherer als der klassische Abstrich",
      "Behandlung erkannter Vorstufen",
      "HIV-Therapie, weil eine geschwächte Abwehr das Risiko vervielfacht",
    ],
    riskGroup: 2,
    cancers: [
      "Gebärmutterhalskrebs (praktisch alle Fälle)",
      "Rachen- und Mandelkrebs",
      "Analkarzinom",
      "Penis-, Vulva- und Vaginalkarzinom",
    ],
    relatedIds: ["helicobacter", "hepatitis-b", "epstein-barr", "hiv"],
    confidence: "mittel",
    sourceIds: ["who-hpv", "iarc-globocan", "iarc-infections"],
  },
  {
    id: "epstein-barr",
    name: "Epstein-Barr-Virus",
    aliases: ["EBV", "Pfeiffersches Drüsenfieber"],
    kind: "virus",
    agent: "Humanes Herpesvirus 4",
    disease: "Pfeiffersches Drüsenfieber, mehrere Krebsarten",
    spread: "weltweit",
    summary:
      "Über 90 Prozent aller Erwachsenen tragen dieses Herpesvirus lebenslang in sich. Meist verläuft die Ansteckung im Kindesalter unbemerkt, bei Jugendlichen als Pfeiffersches Drüsenfieber. Das Virus bleibt danach für immer in den Abwehrzellen und ist Auslöser mehrerer Krebsarten; außerdem gilt es heute als Voraussetzung für die Entstehung der Multiplen Sklerose.",
    deathsPerYear: rng(100_000, 140_000, 180_000),
    deathsYear: "2020 (Krebstote)",
    deathsNote:
      "Dem Virus werden jährlich rund 160.000 bis 200.000 neue Krebsfälle zugerechnet, vor allem Nasen-Rachen-Karzinome und Lymphome. Die Infektion selbst ist nur bei Immunschwäche gefährlich.",
    regions: [
      { name: "Ostasien und Südostasien", share: 0.6, note: "Nasen-Rachen-Karzinom ist in Südchina und Indonesien ungewöhnlich häufig" },
      { name: "Afrika südlich der Sahara", share: 0.2, note: "Burkitt-Lymphom bei Kindern, gehäuft in Malariagebieten" },
      { name: "Übrige Welt", share: 0.2, note: "Hodgkin-Lymphome und Lymphome bei Immungeschwächten" },
    ],
    transmission: ["kontakt"],
    transmissionNote:
      "Über Speichel – daher der Name „kissing disease“ für das Drüsenfieber. Auch über gemeinsam benutztes Geschirr, Zahnbürsten und Transfusionen. Die Ansteckung passiert in Ländern mit engen Wohnverhältnissen meist im Kleinkindalter, in Westeuropa oft erst in der Jugend.",
    cfr: { low: 0, high: 1 },
    cfrNote:
      "Das Drüsenfieber selbst verläuft fast immer harmlos; gefürchtet ist der seltene Milzriss. Tödlich wird EBV über die Krebsarten, die es Jahre später auslöst, und bei Menschen mit stark geschwächtem Immunsystem.",
    incubation: "4 bis 7 Wochen",
    contagious: "Wochen bis Monate nach der Erkrankung; Träger scheiden das Virus lebenslang zeitweise aus.",
    reservoir: "Der Mensch, in den B-Lymphozyten.",
    vaccine: "Keiner zugelassen; mehrere Kandidaten in frühen Studien.",
    treatment:
      "Keine ursächliche Therapie. Bei Lymphomen nach Transplantation wird die Immunsuppression reduziert.",
    prevention: [
      "Kaum möglich, weil fast alle Menschen sich anstecken",
      "Früherkennung des Nasen-Rachen-Karzinoms über Antikörper- und DNA-Tests in Südchina",
    ],
    riskGroup: 2,
    cancers: [
      "Nasen-Rachen-Karzinom",
      "Burkitt-Lymphom",
      "Hodgkin-Lymphom",
      "Magenkarzinom (ein Teil der Fälle)",
      "Lymphome nach Organtransplantation",
    ],
    relatedIds: ["hpv", "helicobacter"],
    confidence: "sehr-niedrig",
    sourceIds: ["iarc-infections", "iarc-globocan"],
  },

  // ───────────── Pilze ─────────────
  {
    id: "aspergillus",
    name: "Aspergillus",
    aliases: ["Schimmelpilz", "Gießkannenschimmel"],
    kind: "pilz",
    agent: "Aspergillus fumigatus und verwandte Arten",
    disease: "Invasive Aspergillose, chronische Lungenaspergillose",
    spread: "weltweit",
    summary:
      "Ein gewöhnlicher Schimmelpilz aus Kompost, Blumenerde und Baustaub – und der tödlichste Pilz überhaupt: Ihm werden rund 1,8 Millionen Todesfälle pro Jahr zugerechnet, mehr als der Malaria. Jeder Mensch atmet täglich seine Sporen ein, ohne zu erkranken. Gefährlich wird er für Menschen nach Chemotherapie oder Transplantation, mit Lungenvorschäden oder schwerer Grippe. Zugleich macht ihn der massive Einsatz von Azol-Fungiziden in der Landwirtschaft resistent gegen die Medikamente, mit denen er behandelt wird.",
    deathsPerYear: rng(1_200_000, 1_800_000, 2_200_000),
    deathsYear: "2024 (Modellschätzung)",
    deathsNote:
      "Aus einer Neuberechnung der weltweiten Pilzkrankheitslast: insgesamt 3,8 Millionen Todesfälle pro Jahr durch Pilzinfektionen, davon etwa 2,5 Millionen direkt ursächlich. Pilzinfektionen werden in Todesursachenstatistiken systematisch nicht erfasst; die Zahlen sind daher Modellrechnungen.",
    regions: [
      { name: "Asien", share: 0.45, note: "Indien und China mit vielen Fällen chronischer Lungenaspergillose nach Tuberkulose" },
      { name: "Afrika", share: 0.2, note: "Folgeerkrankung nach Tuberkulose und bei HIV" },
      { name: "Europa", share: 0.15, note: "Schwerpunkt Intensiv- und Krebsmedizin; Azolresistenz zuerst in den Niederlanden beschrieben" },
      { name: "Amerika", share: 0.13 },
      { name: "Übrige Welt", share: 0.07 },
    ],
    transmission: ["umwelt"],
    transmissionNote:
      "Durch Einatmen von Sporen aus Erde, Kompost, Laub, Heu, Baustaub und feuchten Gebäuden. Nicht von Mensch zu Mensch übertragbar. Bauarbeiten in Krankenhäusern haben mehrfach Ausbrüche auf Krebsstationen ausgelöst.",
    cfr: { low: 30, high: 90 },
    cfrNote:
      "Die invasive Aspergillose ist selbst mit Behandlung in 30 bis 50 Prozent der Fälle tödlich; bei Azolresistenz oder Hirnbeteiligung weit darüber.",
    incubation: "Tage bis Wochen; die chronische Form entwickelt sich über Jahre",
    reservoir: "Erde, Kompost, verrottendes Pflanzenmaterial, feuchte Bausubstanz – weltweit überall.",
    vaccine: "Keiner.",
    treatment:
      "Azol-Antimykotika, bei Resistenz Alternativen mit mehr Nebenwirkungen. Es gibt nur vier Wirkstoffklassen gegen Pilze überhaupt.",
    prevention: [
      "Luftfilter und Überdruckräume für Patienten nach Transplantation",
      "Staubschutz bei Bauarbeiten in Kliniken",
      "Azol-Fungizide in der Landwirtschaft begrenzen, damit die Medikamente wirksam bleiben",
      "Tuberkulose früh behandeln, weil Narben in der Lunge den Pilz einwandern lassen",
    ],
    riskGroup: 2,
    relatedIds: ["candida", "cryptococcus"],
    confidence: "sehr-niedrig",
    sourceIds: ["gaffi", "who-fungal"],
  },
  {
    id: "candida",
    name: "Candida",
    aliases: ["Hefepilz", "Candida auris"],
    kind: "pilz",
    agent: "Candida albicans, Candida auris und weitere Arten",
    disease: "Invasive Candidose, Candidämie",
    spread: "weltweit",
    summary:
      "Hefepilze, die bei den meisten Menschen harmlos auf Haut und Schleimhäuten leben. Gelangen sie über Katheter oder den geschädigten Darm ins Blut, stirbt etwa die Hälfte der Patienten. Besondere Aufmerksamkeit hat Candida auris: erst 2009 beschrieben, inzwischen auf allen Kontinenten, gegen mehrere Antimykotika resistent und auf Krankenhausoberflächen und Haut so beständig, dass ganze Stationen geräumt werden müssen.",
    deathsPerYear: rng(800_000, 995_000, 1_200_000),
    deathsYear: "2024 (Modellschätzung)",
    deathsNote:
      "Rund 1,5 Millionen Fälle invasiver Candidose pro Jahr mit etwa 995.000 Todesfällen. Candida auris macht davon einen kleinen, aber rasch wachsenden Anteil aus.",
    regions: [
      { name: "Asien", share: 0.4, note: "Indien: Ursprungsregion vieler Candida-auris-Linien, hohe Raten auf Intensivstationen" },
      { name: "Amerika", share: 0.2, note: "In den USA haben sich die Candida-auris-Fälle in wenigen Jahren vervielfacht" },
      { name: "Europa", share: 0.17, note: "Ausbrüche in Spanien, Italien, Griechenland und Großbritannien" },
      { name: "Afrika", share: 0.13, note: "Südafrika mit großen Ausbrüchen auf Neugeborenenstationen" },
      { name: "Nahost und übrige Welt", share: 0.1 },
    ],
    transmission: ["kontakt", "umwelt"],
    transmissionNote:
      "Meist aus der eigenen Besiedelung: Der Pilz wandert über Venenkatheter, Beatmungsschläuche oder einen geschädigten Darm ins Blut. Candida auris ist die Ausnahme – er überträgt sich von Patient zu Patient über Hände, Betten, Blutdruckmanschetten und Monitore und überdauert Wochen auf trockenen Flächen.",
    cfr: { low: 30, high: 70 },
    cfrNote:
      "Bei Candidämie liegt die Sterblichkeit um 40 bis 55 Prozent, bei resistenten Stämmen und spätem Therapiebeginn höher.",
    incubation: "Tage bis Wochen nach Beginn der intensivmedizinischen Behandlung",
    reservoir:
      "Haut, Mund und Darm des Menschen; Candida auris zusätzlich Krankenhausoberflächen und offenbar auch die Umwelt.",
    vaccine: "Keiner.",
    treatment:
      "Echinocandine als Mittel der ersten Wahl; Candida auris ist häufig gegen Fluconazol und teils gegen alle Klassen resistent.",
    prevention: [
      "Zentrale Venenkatheter früh entfernen",
      "Screening und Isolierung von Candida-auris-Trägern",
      "Flächendesinfektion mit wirksamen Mitteln – gewöhnliche Reiniger genügen nicht",
      "Antimykotika nicht vorbeugend überdosieren",
    ],
    riskGroup: 2,
    relatedIds: ["aspergillus", "cryptococcus"],
    confidence: "sehr-niedrig",
    sourceIds: ["gaffi", "who-fungal"],
  },
  {
    id: "cryptococcus",
    name: "Cryptococcus",
    kind: "pilz",
    agent: "Cryptococcus neoformans und Cryptococcus gattii",
    disease: "Kryptokokken-Hirnhautentzündung",
    spread: "weltweit",
    summary:
      "Ein Hefepilz aus Vogelkot und Baumhöhlen, der die häufigste tödliche Hirnhautentzündung bei Menschen mit HIV verursacht. Jährlich erkranken rund 150.000 Menschen, über 100.000 sterben – die meisten in Afrika südlich der Sahara, weil die Diagnose spät kommt und die wirksamsten Medikamente fehlen. Ein einfacher Schnelltest auf Antigen im Blut könnte die Erkrankung früh erkennen.",
    deathsPerYear: rng(90_000, 112_000, 150_000),
    deathsYear: "2020",
    deathsNote:
      "Die Zahl ist durch die HIV-Therapie deutlich gesunken (frühere Schätzungen lagen über 600.000), bleibt aber die zweithäufigste Todesursache bei Menschen mit HIV nach Tuberkulose.",
    regions: [
      { name: "Afrika südlich der Sahara", share: 0.73, note: "Drei Viertel aller Fälle; Schwerpunkt dort, wo HIV spät diagnostiziert wird" },
      { name: "Asien und Pazifik", share: 0.15 },
      { name: "Amerika", share: 0.08 },
      { name: "Europa und übrige Welt", share: 0.04, note: "Fast nur bei Immungeschwächten" },
    ],
    transmission: ["umwelt"],
    transmissionNote:
      "Durch Einatmen von Sporen aus Vogelkot (besonders Tauben), Erde und verrottendem Holz von Eukalyptus- und anderen Bäumen. Nicht von Mensch zu Mensch übertragbar. Viele Menschen tragen den Pilz unbemerkt in der Lunge; er bricht erst bei schwacher Abwehr aus und wandert dann ins Gehirn.",
    cfr: { low: 25, high: 70 },
    cfrNote:
      "In Ländern mit guter Versorgung etwa 25 Prozent, in Afrika südlich der Sahara 50 bis 70 Prozent innerhalb von zehn Wochen.",
    incubation: "Wochen bis Monate; nach Jahren der Latenz möglich",
    reservoir: "Vogelkot, Erde, Baumhöhlen (Cryptococcus gattii auch bei gesunden Menschen in Nordamerika und Australien).",
    vaccine: "Keiner.",
    treatment:
      "Kombination von Antimykotika über Wochen; die wirksamste Variante braucht eine einmalige Infusion plus Tabletten und ist vielerorts nicht verfügbar.",
    prevention: [
      "Antigen-Schnelltest bei allen Menschen mit HIV und wenigen Abwehrzellen",
      "Frühe HIV-Therapie – der entscheidende Hebel",
      "Vorbeugende Behandlung bei positivem Test, bevor die Hirnhautentzündung ausbricht",
    ],
    riskGroup: 2,
    relatedIds: ["hiv", "aspergillus", "candida"],
    confidence: "niedrig",
    sourceIds: ["gaffi", "who-fungal", "unaids"],
  },

  // ───────────── Parasiten ─────────────
  {
    id: "malaria",
    name: "Malaria",
    aliases: ["Sumpffieber", "Wechselfieber"],
    kind: "parasit",
    agent: "Plasmodium falciparum, P. vivax und drei weitere Arten",
    disease: "Malaria",
    spread: "regional",
    summary:
      "Die Krankheit, die in der Geschichte der Menschheit vermutlich die meisten Menschen getötet hat, und bis heute die tödlichste durch Insekten übertragene: 2023 starben rund 597.000 Menschen, drei Viertel davon Kinder unter fünf Jahren. 94 Prozent der Todesfälle treten in Afrika auf. Seit 2021 gibt es erstmals Impfstoffe, gleichzeitig breiten sich Mücken aus, die gegen Insektizide, und Parasiten, die gegen Artemisinin resistent sind.",
    deathsPerYear: rng(540_000, 597_000, 660_000),
    deathsYear: "2023",
    deathsNote:
      "263 Millionen Erkrankungen in 83 Ländern. Der Rückgang der Todesfälle stagniert seit etwa 2015; Finanzierungslücken, Resistenzen und die invasive Stadtmücke Anopheles stephensi machen weitere Fortschritte schwer.",
    regions: [
      { name: "Afrika", share: 0.94, deathsPerYear: rng(500_000, 560_000, 620_000), note: "Nigeria allein rund 26 Prozent aller Todesfälle weltweit, DR Kongo 13 Prozent" },
      { name: "Südostasien", share: 0.03, note: "Indien mit dem größten Anteil außerhalb Afrikas" },
      { name: "Östliches Mittelmeer", share: 0.02, note: "Sudan, Somalia, Jemen, Pakistan, Afghanistan" },
      { name: "Amerika", share: 0.01, note: "Amazonasgebiet: Brasilien, Venezuela, Peru; dort überwiegt P. vivax" },
      { name: "Europa", share: null, note: "Seit 2015 malariafrei; in Deutschland rund 1.000 eingeschleppte Fälle pro Jahr mit einzelnen Todesfällen" },
    ],
    transmission: ["vektor", "mutter-kind", "blut"],
    transmissionNote:
      "Durch den Stich weiblicher Anopheles-Mücken, die nachts und in der Dämmerung stechen. Daher wirken imprägnierte Bettnetze so gut. Von Mensch zu Mensch nur über Blut, etwa bei Transfusionen oder von der Mutter auf das Kind.",
    cfr: { low: 0.2, high: 20 },
    cfrNote:
      "Unkomplizierte Malaria heilt behandelt fast immer. Die schwere Malaria tropica mit Hirnbeteiligung endet auch mit Intensivmedizin in 10 bis 20 Prozent tödlich; unbehandelt stirbt die Mehrheit.",
    incubation: "7 bis 30 Tage; P. vivax kann Monate bis Jahre in der Leber ruhen und dann erneut ausbrechen",
    reservoir: "Mensch und Anopheles-Mücken; einzelne Arten auch Affen.",
    vaccine:
      "Zwei Impfstoffe (seit 2021 und 2023) für Kinder in Hochrisikogebieten. Sie senken schwere Verläufe um etwa 30 bis 75 Prozent und werden in über 20 afrikanischen Ländern eingeführt – der erste Impfstoff gegen einen Parasiten überhaupt.",
    treatment:
      "Artemisinin-Kombinationstherapien; bei schwerer Malaria Artesunat als Infusion. In Südostasien und zunehmend in Ostafrika treten teilresistente Parasiten auf.",
    prevention: [
      "Mit Insektizid behandelte Bettnetze – die wirksamste Einzelmaßnahme",
      "Sprühen von Innenräumen, saisonale vorbeugende Behandlung von Kindern",
      "Impfung von Kleinkindern in Hochrisikogebieten",
      "Brutstätten beseitigen; Überwachung der invasiven Stadtmücke Anopheles stephensi",
      "Für Reisende: Mückenschutz und Chemoprophylaxe",
    ],
    riskGroup: 3,
    riskGroupNote: "Plasmodium falciparum ist in Risikogruppe 3 (**) eingestuft: keine Übertragung über die Luft.",
    notifiable: true,
    animalIds: ["malariamuecke"],
    confidence: "hoch",
    sourceIds: ["who-malaria", "gbd", "who-vector"],
  },

  // ───────────── Prionen ─────────────
  {
    id: "cjk",
    name: "Creutzfeldt-Jakob-Krankheit",
    aliases: ["CJK", "CJD", "Rinderwahn (Variante)"],
    kind: "prion",
    agent: "Fehlgefaltetes Prionprotein (PrP^Sc)",
    disease: "Übertragbare schwammartige Hirnerkrankung",
    spread: "weltweit",
    summary:
      "Kein Lebewesen, sondern ein fehlgefaltetes Eiweiß, das gesunde Eiweiße im Gehirn zwingt, sich ebenso falsch zu falten – eine Kettenreaktion, die das Gehirn schwammartig durchlöchert. Die Krankheit ist ausnahmslos tödlich, meist innerhalb weniger Monate, und es gibt keine Behandlung. Prionen widerstehen Kochen, Formalin und normaler Sterilisation, weshalb sie schon über Operationsinstrumente, Hornhauttransplantate und Wachstumshormon aus Leichenhypophysen übertragen wurden.",
    deathsPerYear: rng(7_000, 11_000, 16_000),
    deathsYear: "Hochrechnung aus Meldesystemen",
    deathsNote:
      "Die sporadische Form tritt mit 1 bis 2 Fällen pro Million Einwohner und Jahr auf; auf die Weltbevölkerung hochgerechnet ergibt das diese Größenordnung. Gemeldet werden weit weniger, weil die Diagnose ein Speziallabor braucht. In Deutschland werden jährlich etwa 80 bis 120 Fälle erfasst.",
    regions: [
      { name: "Weltweit (sporadische Form)", share: 0.85, note: "Gleichmäßig verteilt, 1 bis 2 Fälle pro Million Einwohner; 85 Prozent aller Fälle" },
      { name: "Großbritannien (Variante nach BSE)", share: null, note: "178 Todesfälle seit 1995 nach dem Verzehr von Rindfleisch aus BSE-Beständen; Höhepunkt 2000, seither einzelne Fälle" },
      { name: "Erbliche Formen", share: 0.1, note: "Familiäre Häufungen, etwa die Schlaflosigkeits-Form in einer italienischen Familie und ein Cluster in der Slowakei" },
      { name: "Papua-Neuguinea (Kuru)", share: null, note: "Bis in die 1950er Jahre starben beim Volk der Fore über 2.000 Menschen an Kuru, übertragen durch rituellen Verzehr Verstorbener" },
    ],
    transmission: ["kontakt", "wasser-nahrung"],
    transmissionNote:
      "85 Prozent der Fälle entstehen spontan ohne erkennbare Ursache, etwa 10 Prozent sind erblich. Übertragen wurde die Krankheit über infiziertes Nervengewebe: Hirnhaut- und Hornhauttransplantate, unzureichend sterilisierte neurochirurgische Instrumente und aus Leichen gewonnenes Wachstumshormon. Die Variante CJK kam über Rindfleisch aus BSE-Beständen. Von Mensch zu Mensch im Alltag ist sie nicht übertragbar.",
    cfr: { low: 100, high: 100 },
    cfrNote:
      "Ausnahmslos tödlich. Von den ersten Symptomen bis zum Tod vergehen bei der sporadischen Form meist vier bis sechs Monate.",
    incubation:
      "Bei der sporadischen Form nicht bestimmbar. Nach belegter Übertragung vergehen Jahre bis Jahrzehnte – bei Kuru bis über 50 Jahre.",
    reservoir:
      "Fehlgefaltete Prionproteine in Nervengewebe. Verwandte Tierseuchen: BSE bei Rindern, Scrapie bei Schafen, die Chronic Wasting Disease bei Hirschen in Nordamerika und Skandinavien.",
    vaccine: "Keiner. Prionen lösen keine Immunantwort aus.",
    treatment:
      "Keine. Alle geprüften Wirkstoffe sind gescheitert; die Behandlung beschränkt sich auf die Linderung der Beschwerden.",
    prevention: [
      "Einwegmaterial oder Verschrottung von Instrumenten nach Eingriffen am Nervensystem",
      "Verbot von Tiermehl in Futtermitteln und Entfernen des Risikomaterials beim Schlachten – hat BSE beendet",
      "Ausschluss von Spendern mit CJK-Risiko bei Blut, Gewebe und Hornhaut",
      "Wachstumshormon nur noch gentechnisch, nicht mehr aus Leichenhypophysen",
    ],
    riskGroup: 3,
    riskGroupNote:
      "Risikogruppe 3 (**): keine Übertragung über die Luft, aber besondere Anforderungen, weil die üblichen Desinfektions- und Sterilisationsverfahren nicht wirken.",
    notifiable: true,
    outbreaks: [
      "1986–2000 Großbritannien: Über 180.000 Rinder erkranken an BSE, 4,4 Millionen Tiere werden vorsorglich getötet",
      "1995–2024: 178 Todesfälle durch die Variante CJK in Großbritannien, dazu 28 in Frankreich und wenige weitere Länder",
      "1950er Jahre: Kuru beim Volk der Fore in Papua-Neuguinea; das Ende der Totenriten beendet die Epidemie",
    ],
    confidence: "sehr-niedrig",
    sourceIds: ["cjd-surveillance", "rki", "who-prion"],
  },
]

export const PATHOGEN_BY_ID = Object.fromEntries(PATHOGENS.map((p) => [p.id, p])) as Record<
  string,
  Pathogen
>

/** Erreger, die eine bezifferte Zahl von Toten pro Jahr haben, absteigend sortiert. */
export const PATHOGENS_BY_DEATHS = [...PATHOGENS]
  .filter((p) => (p.deathsPerYear?.best ?? 0) > 0)
  .sort((a, b) => (b.deathsPerYear?.best ?? 0) - (a.deathsPerYear?.best ?? 0))

/** Summe der besten Schätzungen – Vorsicht: Mehrfachzählung bei Koinfektionen (HIV und Tuberkulose). */
export const PATHOGEN_DEATHS_TOTAL = PATHOGENS_BY_DEATHS.reduce(
  (sum, p) => sum + (p.deathsPerYear?.best ?? 0),
  0
)
