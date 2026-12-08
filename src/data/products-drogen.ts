import type { Product } from "./types"

/**
 * STARTDATEN – GROBE SCHÄTZWERTE, siehe Hinweis in products.ts.
 * Produktionsmengen illegaler Drogen sind nur grob geschätzt (UNODC); die
 * Zuordnung von Todesfällen zu einzelnen Substanzen ist wegen Mischkonsum unsicher.
 *
 * Gefahrenhinweise: Für Drogen gibt es keine harmonisierte CLP-Einstufung. Übernommen
 * wird die Selbsteinstufung, die die Mehrheit der Meldungen im ECHA C&L-Verzeichnis
 * angibt (abgerufen über PubChem), für die als Straßenware übliche Form.
 */
export const DRUG_PRODUCTS: Product[] = [
  {
    id: "heroin",
    name: "Heroin",
    category: "Drogen",
    tags: ["Droge", "Illegal", "Opioid", "Konfliktrohstoff", "Gefahrstoff", "Giftig"],
    summary:
      "Heroin wird aus Schlafmohn gewonnen, vor allem in Myanmar und bis 2022 in Afghanistan. Es tötet durch Atemlähmung bei Überdosis und indirekt über Infektionen beim Spritzen. Seit dem Anbauverbot der Taliban ist das Angebot knapper, und in vielen Ländern verdrängt das stärkere Fentanyl das Heroin.",
    baseUnit: "kg",
    annualVolume: { low: 200_000, best: 300_000, high: 500_000 },
    volumeLabel: "Weltweiter Konsum, reine Substanz (grobe Schätzung)",
    volumeSourceIds: ["unodc-wdr", "unodc-crop"],
    units: [
      {
        id: "dose",
        label: "Konsumeinheit (≈ 30 mg rein)",
        factor: 0.00003,
        note: "Grobe Umrechnung; Straßenheroin ist stark gestreckt",
      },
      { id: "g", label: "Gramm (rein)", factor: 0.001 },
      { id: "kg", label: "Kilogramm (rein)", factor: 1 },
    ],
    defaultUnitId: "g",
    deaths: [
      {
        id: "her-overdose",
        phase: "nutzung",
        label: "Überdosis (Atemlähmung)",
        cause: "produktgefahr",
        perYear: { low: 15_000, best: 30_000, high: 60_000 },
        region: "Iran, Indien, Pakistan, Russland, Europa, Nordamerika",
        note: "Oft Mischkonsum mit Benzodiazepinen, Alkohol oder Fentanyl. Todesfälle durch Fentanyl werden beim Produkt Fentanyl gezählt.",
        sourceIds: ["unodc-wdr", "euda", "gbd"],
      },
      {
        id: "her-infection",
        phase: "nutzung",
        label: "HIV und Hepatitis C durch geteilte Spritzen",
        cause: "produktgefahr",
        perYear: { low: 20_000, best: 50_000, high: 100_000 },
        note: "Betrifft injizierende Drogenkonsumenten insgesamt; Heroin ist die häufigste injizierte Droge.",
        sourceIds: ["gbd", "unodc-wdr"],
      },
      {
        id: "her-trade",
        phase: "beschaffung",
        label: "Gewalt in Anbau und Schmuggel",
        cause: "kriminalitaet",
        contributing: ["gewalt"],
        perYear: { low: 1_000, best: 3_000, high: 10_000 },
        region: "Myanmar (Shan-Staat), Afghanistan, Mexiko (Guerrero), Iran (Grenze)",
        sourceIds: ["unodc-wdr", "acled"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS06"],
      h: [
        { code: "H300", text: "Lebensgefahr bei Verschlucken." },
        { code: "H310", text: "Lebensgefahr bei Hautkontakt." },
        { code: "H330", text: "Lebensgefahr bei Einatmen." },
      ],
      p: [
        { code: "P260", text: "Staub nicht einatmen." },
        { code: "P262", text: "Nicht in die Augen, auf die Haut oder auf die Kleidung gelangen lassen." },
        { code: "P264", text: "Nach Gebrauch Hände gründlich waschen." },
        { code: "P270", text: "Bei Gebrauch nicht essen, trinken oder rauchen." },
        { code: "P280", text: "Schutzhandschuhe/Schutzkleidung tragen." },
        { code: "P284", text: "Atemschutz tragen." },
        {
          code: "P301+P310",
          text: "BEI VERSCHLUCKEN: Sofort GIFTINFORMATIONSZENTRUM oder Arzt anrufen.",
        },
        {
          code: "P304+P340",
          text: "BEI EINATMEN: Die Person an die frische Luft bringen und für ungehinderte Atmung sorgen.",
        },
        { code: "P405", text: "Unter Verschluss aufbewahren." },
        { code: "P501", text: "Inhalt/Behälter einer zugelassenen Entsorgung zuführen." },
      ],
      basis:
        "Diamorphin (Base). Keine harmonisierte Einstufung; Selbsteinstufung der Mehrheit der Meldungen (68 %) im ECHA C&L-Verzeichnis",
      sourceIds: ["echa-cl", "pubchem"],
    },
    confidence: "sehr-niedrig",
    notes: [
      "Afghanistan lieferte bis 2022 rund 80 % des Opiums der Welt. Nach dem Anbauverbot der Taliban (2022) brach der Anbau dort 2023 um rund 95 % ein; Myanmar wurde zum größten Produzenten. Lagerbestände puffern den Markt.",
      "Synthetische Opioide wie Fentanyl sind nicht eingerechnet (eigenes Produkt). In Nordamerika töten sie inzwischen weit mehr Menschen als Heroin.",
    ],
  },

  {
    id: "fentanyl",
    name: "Fentanyl",
    category: "Drogen",
    tags: ["Droge", "Illegal", "Opioid", "Synthetisch", "Medikament", "Gefahrstoff", "Giftig"],
    summary:
      "Fentanyl ist ein synthetisches Opioid, rund 50-mal stärker als Heroin, und in der Medizin ein unverzichtbares Schmerz- und Narkosemittel. Illegal hergestellt, meist in Mexiko aus chinesischen Vorläuferstoffen, ist es die tödlichste Droge Nordamerikas. Viele Opfer wissen nicht, dass sie es nehmen: Es steckt in gefälschten Tabletten und gestrecktem Heroin, Kokain oder Methamphetamin.",
    baseUnit: "kg",
    annualVolume: { low: 3_000, best: 6_000, high: 15_000 },
    volumeLabel: "Illegaler Konsum, reine Substanz (grobe Schätzung)",
    volumeSourceIds: ["unodc-wdr"],
    units: [
      { id: "mg", label: "Milligramm", factor: 0.000001 },
      { id: "g", label: "Gramm", factor: 0.001 },
      { id: "kg", label: "Kilogramm", factor: 1 },
    ],
    defaultUnitId: "g",
    deaths: [
      {
        id: "fen-overdose",
        phase: "nutzung",
        label: "Überdosis (Atemlähmung)",
        cause: "produktgefahr",
        contributing: ["kriminalitaet"],
        perYear: { low: 45_000, best: 60_000, high: 80_000 },
        region: "USA, Kanada; zunehmend Mexiko und Europa",
        note: "In den USA starben 2022 und 2023 jeweils über 70.000 Menschen an synthetischen Opioiden, 2024 deutlich weniger (rund 48.000). Ausgelöst wird der Tod oft durch Beimischung ohne Wissen der Konsumierenden. Bei Mischkonsum sind Überschneidungen mit Kokain und Methamphetamin möglich.",
        sourceIds: ["cdc-overdose", "health-canada-opioids", "euda"],
      },
      {
        id: "fen-cartel",
        phase: "beschaffung",
        label: "Kartellgewalt in Mexiko (Sinaloa-Kartell, CJNG)",
        cause: "kriminalitaet",
        perYear: null,
        region: "Mexiko",
        note: "Wird beim Kokain gezählt, weil dieselben Kartelle beide Drogen handeln.",
        sourceIds: ["inegi", "insight-crime"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS06", "GHS08"],
      h: [
        { code: "H300", text: "Lebensgefahr bei Verschlucken." },
        { code: "H310", text: "Lebensgefahr bei Hautkontakt." },
        { code: "H330", text: "Lebensgefahr bei Einatmen." },
        { code: "H317", text: "Kann allergische Hautreaktionen verursachen." },
        {
          code: "H334",
          text: "Kann bei Einatmen Allergie, asthmaartige Symptome oder Atembeschwerden verursachen.",
        },
      ],
      p: [
        { code: "P260", text: "Staub nicht einatmen." },
        { code: "P262", text: "Nicht in die Augen, auf die Haut oder auf die Kleidung gelangen lassen." },
        { code: "P264", text: "Nach Gebrauch Hände gründlich waschen." },
        { code: "P270", text: "Bei Gebrauch nicht essen, trinken oder rauchen." },
        { code: "P280", text: "Schutzhandschuhe/Schutzkleidung/Augenschutz tragen." },
        { code: "P284", text: "Atemschutz tragen." },
        {
          code: "P301+P310",
          text: "BEI VERSCHLUCKEN: Sofort GIFTINFORMATIONSZENTRUM oder Arzt anrufen.",
        },
        {
          code: "P304+P340",
          text: "BEI EINATMEN: Die Person an die frische Luft bringen und für ungehinderte Atmung sorgen.",
        },
        { code: "P405", text: "Unter Verschluss aufbewahren." },
        { code: "P501", text: "Inhalt/Behälter einer zugelassenen Entsorgung zuführen." },
      ],
      basis:
        "Fentanylcitrat (pharmazeutische Form; illegale Ware ist meist das Hydrochlorid). Keine harmonisierte Einstufung; Selbsteinstufung der Mehrheit der Meldungen im ECHA C&L-Verzeichnis",
      sourceIds: ["echa-cl", "pubchem"],
    },
    confidence: "niedrig",
    notes: [
      "Die Todeszahlen sind gut belegt, die Menge kaum: Wie viel Fentanyl konsumiert wird, ist nur aus Beschlagnahmungen grob geschätzt. Der Wert pro Gramm ist daher sehr unsicher.",
      "Medizinisch verwendetes Fentanyl (Schmerzpflaster, Narkose) ist nicht enthalten. In Europa breiten sich verwandte synthetische Opioide aus, vor allem Nitazene.",
    ],
  },

  {
    id: "amphetamin",
    name: "Amphetamin",
    category: "Drogen",
    tags: ["Droge", "Illegal", "Stimulans", "Synthetisch", "Medikament", "Gefahrstoff", "Giftig"],
    summary:
      "Amphetamin („Speed“) wird in Europa vor allem in den Niederlanden, Belgien und Polen hergestellt. Im Nahen Osten wird es als „Captagon“-Pille gehandelt, die lange in Syrien produziert wurde. Als Medikament wird es gegen ADHS eingesetzt.",
    baseUnit: "kg",
    annualVolume: { low: 200_000, best: 400_000, high: 800_000 },
    volumeLabel: "Weltweiter illegaler Konsum, reine Substanz (grobe Schätzung)",
    volumeSourceIds: ["unodc-wdr", "euda"],
    units: [
      { id: "pill", label: "Captagon-Pille (≈ 10 mg Amphetamin)", factor: 0.00001, note: "Wirkstoffgehalt schwankt stark" },
      { id: "g", label: "Gramm (rein)", factor: 0.001 },
      { id: "kg", label: "Kilogramm (rein)", factor: 1 },
    ],
    defaultUnitId: "g",
    deaths: [
      {
        id: "amph-health",
        phase: "nutzung",
        label: "Überdosis, Herzinfarkt, Schlaganfall, Überhitzung",
        cause: "produktgefahr",
        perYear: { low: 1_000, best: 3_000, high: 8_000 },
        region: "Europa, Naher Osten",
        note: "Die Gesundheitsstatistik fasst Amphetamin und Methamphetamin meist zusammen; hier ist der kleinere Amphetamin-Anteil geschätzt.",
        sourceIds: ["gbd", "euda"],
      },
      {
        id: "amph-captagon",
        phase: "beschaffung",
        label: "Gewalt im Captagon-Schmuggel",
        cause: "kriminalitaet",
        contributing: ["gewalt"],
        perYear: { low: 50, best: 300, high: 1_000 },
        region: "Syrien, Libanon, Jordanien (Grenze), Irak",
        sourceIds: ["unodc-wdr", "acled"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS06"],
      h: [{ code: "H301", text: "Giftig bei Verschlucken." }],
      p: [
        { code: "P264", text: "Nach Gebrauch Hände gründlich waschen." },
        { code: "P270", text: "Bei Gebrauch nicht essen, trinken oder rauchen." },
        {
          code: "P301+P310",
          text: "BEI VERSCHLUCKEN: Sofort GIFTINFORMATIONSZENTRUM oder Arzt anrufen.",
        },
        { code: "P330", text: "Mund ausspülen." },
        { code: "P405", text: "Unter Verschluss aufbewahren." },
        { code: "P501", text: "Inhalt/Behälter einer zugelassenen Entsorgung zuführen." },
      ],
      basis:
        "Amphetaminsulfat (übliche Form der Straßenware). Keine harmonisierte Einstufung; Selbsteinstufung der Mehrheit der Meldungen (98 %) im ECHA C&L-Verzeichnis",
      sourceIds: ["echa-cl", "pubchem"],
    },
    confidence: "sehr-niedrig",
    notes: [
      "Nach dem Sturz der Assad-Regierung im Dezember 2024 wurden in Syrien zahlreiche Captagon-Fabriken entdeckt. Der wichtigste Absatzmarkt ist Saudi-Arabien.",
      "Medizinisch verordnetes Amphetamin (ADHS) ist in Menge und Todeszahlen nicht enthalten.",
    ],
  },

  {
    id: "methamphetamin",
    name: "Methamphetamin",
    category: "Drogen",
    tags: ["Droge", "Illegal", "Stimulans", "Synthetisch", "Gefahrstoff", "Giftig"],
    summary:
      "Methamphetamin („Crystal“, „Ice“, „Shabu“, „Yaba“) ist die am schnellsten wachsende Droge der Welt. Die größten Labore stehen im Shan-Staat in Myanmar und in Mexiko. In Ost- und Südostasien werden jedes Jahr Rekordmengen beschlagnahmt.",
    baseUnit: "kg",
    annualVolume: { low: 1_000_000, best: 2_000_000, high: 3_000_000 },
    volumeLabel: "Weltweite Produktion (grobe Schätzung aus Beschlagnahmungen)",
    volumeSourceIds: ["unodc-wdr", "unodc-synthetic"],
    units: [
      { id: "yaba", label: "Yaba-Pille (≈ 20 mg)", factor: 0.00002, note: "Pille mit Koffein gestreckt" },
      { id: "g", label: "Gramm", factor: 0.001 },
      { id: "kg", label: "Kilogramm", factor: 1 },
    ],
    defaultUnitId: "g",
    deaths: [
      {
        id: "meth-health",
        phase: "nutzung",
        label: "Überdosis, Herz-Kreislauf-Versagen, Psychosen",
        cause: "produktgefahr",
        perYear: { low: 20_000, best: 35_000, high: 60_000 },
        region: "USA, Südostasien, Australien, Südafrika",
        note: "In den USA sterben jährlich rund 30.000 Menschen an Psychostimulanzien, meist Methamphetamin, oft zusammen mit Fentanyl.",
        sourceIds: ["cdc-overdose", "gbd"],
      },
      {
        id: "meth-drugwar",
        phase: "beschaffung",
        label: "Tötungen im „Krieg gegen Drogen“ und Gewalt im Handel",
        cause: "gewalt",
        contributing: ["kriminalitaet"],
        perYear: { low: 500, best: 2_000, high: 6_000 },
        region: "Philippinen, Myanmar, Thailand",
        note: "Auf den Philippinen wurden 2016–2022 offiziell über 6.000, nach Menschenrechtsorganisationen 12.000 bis 30.000 Menschen getötet. Kartellgewalt in Mexiko wird beim Kokain gezählt.",
        sourceIds: ["icc-philippines", "acled"],
      },
      {
        id: "meth-labs",
        phase: "beschaffung",
        label: "Explosionen und giftige Dämpfe in Laboren",
        cause: "arbeitsunfall",
        contributing: ["produktgefahr"],
        perYear: { low: 10, best: 50, high: 200 },
        sourceIds: ["unodc-wdr"],
      },
    ],
    hazards: {
      signalWord: "Gefahr",
      pictograms: ["GHS06"],
      h: [{ code: "H301", text: "Giftig bei Verschlucken." }],
      p: [
        { code: "P264", text: "Nach Gebrauch Hände gründlich waschen." },
        { code: "P270", text: "Bei Gebrauch nicht essen, trinken oder rauchen." },
        {
          code: "P301+P310",
          text: "BEI VERSCHLUCKEN: Sofort GIFTINFORMATIONSZENTRUM oder Arzt anrufen.",
        },
        { code: "P330", text: "Mund ausspülen." },
        { code: "P405", text: "Unter Verschluss aufbewahren." },
        { code: "P501", text: "Inhalt/Behälter einer zugelassenen Entsorgung zuführen." },
      ],
      basis:
        "Methamphetaminhydrochlorid (kristalline Form). Keine harmonisierte Einstufung; Selbsteinstufung der Mehrheit der Meldungen (93 %) im ECHA C&L-Verzeichnis",
      sourceIds: ["echa-cl", "pubchem"],
    },
    confidence: "sehr-niedrig",
    notes: [
      "Die Produktionsmenge ist aus Beschlagnahmungen hochgerechnet und daher sehr unsicher.",
    ],
  },

  {
    id: "ketamin",
    name: "Ketamin",
    category: "Drogen",
    tags: ["Droge", "Illegal", "Synthetisch", "Medikament", "Gefahrstoff"],
    summary:
      "Ketamin ist ein unverzichtbares Narkosemittel und steht auf der WHO-Liste der unentbehrlichen Arzneimittel. Als Partydroge verbreitet es sich vor allem in Ost- und Südostasien und in Großbritannien. Es tötet selten direkt, aber durch Unfälle im Rausch; Dauerkonsum zerstört die Blase.",
    baseUnit: "kg",
    annualVolume: { low: 50_000, best: 150_000, high: 300_000 },
    volumeLabel: "Weltweiter illegaler Konsum (grobe Schätzung)",
    volumeSourceIds: ["unodc-wdr", "unodc-synthetic"],
    units: [
      { id: "g", label: "Gramm", factor: 0.001 },
      { id: "kg", label: "Kilogramm", factor: 1 },
    ],
    defaultUnitId: "g",
    deaths: [
      {
        id: "ket-acute",
        phase: "nutzung",
        label: "Vergiftungen und tödliche Unfälle im Rausch (Ertrinken, Stürze, Verkehr)",
        cause: "produktgefahr",
        perYear: { low: 200, best: 800, high: 3_000 },
        region: "Ost- und Südostasien, Großbritannien",
        note: "In England und Wales stieg die Zahl der Todesfälle mit Ketamin-Beteiligung in den letzten Jahren stark an.",
        sourceIds: ["ons-drugs", "unodc-wdr"],
      },
      {
        id: "ket-bladder",
        phase: "nutzung",
        label: "Folgeschäden an Blase und Nieren (Ketamin-Zystitis)",
        cause: "produktgefahr",
        perYear: null,
        note: "Häufig und schwer, aber selten direkt tödlich; nicht beziffert.",
        sourceIds: ["euda"],
      },
      {
        id: "ket-trade",
        phase: "beschaffung",
        label: "Organisierte Kriminalität in der Herstellung",
        cause: "kriminalitaet",
        perYear: null,
        region: "Myanmar, Kambodscha",
        sourceIds: ["unodc-synthetic"],
      },
    ],
    hazards: {
      signalWord: "Achtung",
      pictograms: ["GHS07"],
      h: [
        { code: "H302", text: "Gesundheitsschädlich bei Verschlucken." },
        { code: "H315", text: "Verursacht Hautreizungen." },
        { code: "H319", text: "Verursacht schwere Augenreizung." },
        { code: "H335", text: "Kann die Atemwege reizen." },
      ],
      p: [
        { code: "P261", text: "Einatmen von Staub vermeiden." },
        { code: "P264", text: "Nach Gebrauch Hände gründlich waschen." },
        { code: "P270", text: "Bei Gebrauch nicht essen, trinken oder rauchen." },
        { code: "P280", text: "Schutzhandschuhe/Augenschutz tragen." },
        {
          code: "P301+P312",
          text: "BEI VERSCHLUCKEN: Bei Unwohlsein GIFTINFORMATIONSZENTRUM oder Arzt anrufen.",
        },
        {
          code: "P305+P351+P338",
          text: "BEI KONTAKT MIT DEN AUGEN: Einige Minuten lang behutsam mit Wasser spülen. Eventuell vorhandene Kontaktlinsen nach Möglichkeit entfernen. Weiter spülen.",
        },
        { code: "P501", text: "Inhalt/Behälter einer zugelassenen Entsorgung zuführen." },
      ],
      basis:
        "Ketaminhydrochlorid. Keine harmonisierte Einstufung; Selbsteinstufung der Mehrheit der Meldungen im ECHA C&L-Verzeichnis. Etwa 42 % der Meldungen nennen zusätzlich H361 (Verdacht auf Fortpflanzungsschädigung) und H373 (Organschäden bei wiederholter Exposition)",
      sourceIds: ["echa-cl", "pubchem"],
    },
    confidence: "sehr-niedrig",
    notes: [
      "Der medizinische Einsatz in Narkose und Schmerztherapie (und Esketamin gegen Depressionen) ist nicht enthalten.",
    ],
  },

  {
    id: "cannabis",
    name: "Cannabis",
    category: "Drogen",
    tags: ["Droge", "Pflanzlich", "Medikament", "Gefahrstoff"],
    summary:
      "Cannabis ist die meistkonsumierte illegale Droge der Welt, inzwischen in Kanada, Uruguay und Teilen der USA legal und in Deutschland teilweise legalisiert. Eine tödliche Überdosis ist praktisch nicht bekannt; Tote entstehen durch Unfälle unter Einfluss und durch Gewalt im illegalen Handel.",
    baseUnit: "kg",
    annualVolume: { low: 10_000_000, best: 20_000_000, high: 40_000_000 },
    volumeLabel: "Weltweiter Konsum, Blüten und Harz (grobe Schätzung, ≈ 230 Mio. Konsumierende)",
    volumeSourceIds: ["unodc-wdr"],
    units: [
      { id: "joint", label: "Joint (≈ 0,4 g)", factor: 0.0004 },
      { id: "g", label: "Gramm", factor: 0.001 },
      { id: "oz", label: "Unze (28 g)", factor: 0.028 },
      { id: "kg", label: "Kilogramm", factor: 1 },
    ],
    defaultUnitId: "joint",
    deaths: [
      {
        id: "can-traffic",
        phase: "nutzung",
        label: "Verkehrsunfälle unter Cannabiseinfluss",
        cause: "produktgefahr",
        perYear: { low: 2_000, best: 5_000, high: 15_000 },
        note: "Oft zusammen mit Alkohol; die Zuordnung ist unsicher.",
        sourceIds: ["unodc-wdr", "gbd"],
      },
      {
        id: "can-trade",
        phase: "beschaffung",
        label: "Gewalt im illegalen Handel",
        cause: "kriminalitaet",
        perYear: { low: 500, best: 2_000, high: 6_000 },
        region: "Mexiko, Marokko-Spanien-Route, Brasilien, Westafrika",
        note: "Banden handeln meist mit mehreren Drogen; nur ein Teil der Gewalt lässt sich Cannabis zuordnen.",
        sourceIds: ["unodc-wdr", "insight-crime"],
      },
      {
        id: "can-psychosis",
        phase: "nutzung",
        label: "Psychosen und Folgeschäden bei hochpotentem Cannabis",
        cause: "produktgefahr",
        perYear: null,
        sourceIds: ["euda"],
      },
    ],
    hazards: {
      signalWord: "Achtung",
      pictograms: ["GHS07", "GHS08"],
      h: [
        { code: "H302", text: "Gesundheitsschädlich bei Verschlucken." },
        {
          code: "H361",
          text: "Kann vermutlich die Fruchtbarkeit beeinträchtigen oder das Kind im Mutterleib schädigen.",
        },
      ],
      p: [
        { code: "P201", text: "Vor Gebrauch besondere Anweisungen einholen." },
        { code: "P264", text: "Nach Gebrauch Hände gründlich waschen." },
        { code: "P270", text: "Bei Gebrauch nicht essen, trinken oder rauchen." },
        { code: "P280", text: "Schutzhandschuhe tragen." },
        {
          code: "P308+P313",
          text: "BEI Exposition oder falls betroffen: Ärztlichen Rat einholen/ärztliche Hilfe hinzuziehen.",
        },
        { code: "P405", text: "Unter Verschluss aufbewahren." },
        { code: "P501", text: "Inhalt/Behälter einer zugelassenen Entsorgung zuführen." },
      ],
      basis:
        "Beispielstoff Δ9-Tetrahydrocannabinol (THC, Reinsubstanz). Keine harmonisierte Einstufung; Selbsteinstufung der Mehrheit der Meldungen im ECHA C&L-Verzeichnis. Gilt nicht für die Pflanze",
      sourceIds: ["echa-cl", "pubchem"],
    },
    confidence: "sehr-niedrig",
    notes: [
      "Gemessen an der Zahl der Konsumierenden ist Cannabis die tödlich harmloseste Droge in dieser Sammlung. Die Gesundheitsstatistik (GBD) weist keine direkten Todesfälle durch Cannabiskonsumstörungen aus.",
    ],
  },
]
