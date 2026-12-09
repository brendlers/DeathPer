/**
 * Prüft die Daten in src/data auf Konsistenz. Aufruf: npm run check:data
 * Bricht mit Exitcode 1 ab, wenn ein Fehler gefunden wird; Warnungen brechen nicht ab.
 */
import { createRequire } from "node:module"
import { geoContains, geoDistance } from "d3-geo"
import { feature } from "topojson-client"
import { ANIMAL_SITES, ANIMALS } from "../src/data/animals.ts"
import { EVENTS } from "../src/data/events.ts"
import { EXPLOSIVES } from "../src/data/explosives.ts"
import { HOTSPOTS } from "../src/data/hotspots.ts"
import { COMMODITIES, MINING_SITES } from "../src/data/mines.ts"
import { PATHOGEN_SITES } from "../src/data/pathogen-sites.ts"
import { PATHOGENS } from "../src/data/pathogens.ts"
import { PRODUCTS } from "../src/data/products.ts"
import { REGION_PROFILES, REGION_THEMES } from "../src/data/regions.ts"
import { SOURCES } from "../src/data/sources.ts"
import type { Hazards, Range } from "../src/data/types.ts"

const require = createRequire(import.meta.url)
const world = require("world-atlas/countries-110m.json") as {
  objects: { countries: { geometries: { id?: string }[] } }
}
const COUNTRY_IDS = new Set(world.objects.countries.geometries.map((g) => String(g.id)))
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const COUNTRY_SHAPES = (feature(world as any, (world as any).objects.countries) as any).features as {
  id: string
}[]

/**
 * Warnt, wenn ein Punkt weit außerhalb der angegebenen Länder liegt (vertauschte Koordinaten,
 * falsches Land). Küstenorte und Grenzlagen sind in der 110m-Karte ungenau; daher gilt erst
 * ein Abstand von über 150 km zur nächsten Stützstelle des Landes als Fehler.
 */
function checkPoint(lat: number, lon: number, countryIds: string[], where: string) {
  if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return err(where, "Koordinaten außerhalb des gültigen Bereichs")
  const shapes = COUNTRY_SHAPES.filter((c) => countryIds.includes(String(c.id)))
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (shapes.length === 0 || shapes.some((c) => geoContains(c as any, [lon, lat]))) return
  let min = Infinity
  const visit = (x: unknown): void => {
    if (Array.isArray(x) && typeof x[0] === "number") min = Math.min(min, geoDistance([lon, lat], x as [number, number]))
    else if (Array.isArray(x)) x.forEach(visit)
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  for (const c of shapes) visit((c as any).geometry.coordinates)
  const km = Math.round(min * 6371)
  if (km > 150) warn(where, `Punkt liegt rund ${km} km außerhalb von ${countryIds.join("/")}`)
}

const errors: string[] = []
const warnings: string[] = []
const err = (where: string, msg: string) => errors.push(`${where}: ${msg}`)
const warn = (where: string, msg: string) => warnings.push(`${where}: ${msg}`)

const SOURCE_IDS = new Set(SOURCES.map((s) => s.id))
const PRODUCT_IDS = new Set(PRODUCTS.map((p) => p.id))
const HOTSPOT_IDS = new Set(HOTSPOTS.map((h) => h.id))
const used = new Set<string>()

function dupes(ids: string[], where: string) {
  const seen = new Set<string>()
  for (const id of ids) {
    if (seen.has(id)) err(where, `doppelte ID „${id}“`)
    seen.add(id)
  }
}

function checkRange(r: Range, where: string) {
  if (!(r.low <= r.best && r.best <= r.high)) err(where, `Spanne nicht geordnet (${r.low} / ${r.best} / ${r.high})`)
  if (r.low < 0) err(where, "negative Spanne")
}

function checkSources(ids: string[], where: string) {
  if (ids.length === 0) warn(where, "keine Quelle")
  for (const id of ids) {
    used.add(id)
    if (!SOURCE_IDS.has(id)) err(where, `unbekannte Quelle „${id}“`)
  }
}

dupes(SOURCES.map((s) => s.id), "Quellen")
for (const s of SOURCES) if (!/^https:\/\//.test(s.url)) err(`Quelle ${s.id}`, "URL muss mit https:// beginnen")

// Produkte
dupes(PRODUCTS.map((p) => p.id), "Produkte")
for (const p of PRODUCTS) {
  const at = `Produkt ${p.id}`
  if (!/^[a-z0-9-]+$/.test(p.id)) err(at, "ID nur aus Kleinbuchstaben, Ziffern und Bindestrich")
  checkRange(p.annualVolume, `${at} annualVolume`)
  if (p.annualVolume.low <= 0) err(at, "annualVolume muss positiv sein")
  checkSources(p.volumeSourceIds, `${at} volumeSourceIds`)
  dupes(p.units.map((u) => u.id), `${at} Einheiten`)
  if (!p.units.some((u) => u.id === p.defaultUnitId)) err(at, `defaultUnitId „${p.defaultUnitId}“ fehlt in units`)
  for (const u of p.units) if (!(u.factor > 0)) err(`${at} Einheit ${u.id}`, "factor muss positiv sein")
  dupes(p.deaths.map((d) => d.id), `${at} Todesursachen`)
  for (const d of p.deaths) {
    if (d.perYear) checkRange(d.perYear, `${at} ${d.id}`)
    if (d.contributing?.includes(d.cause)) err(`${at} ${d.id}`, "Hauptursache auch in contributing")
    checkSources(d.sourceIds, `${at} ${d.id}`)
  }
  if (p.deaths.every((d) => d.perYear === null)) warn(at, "keine bezifferten Todesfälle")
  if (p.extraction) {
    checkRange(p.extraction.tonnesPerBaseUnit, `${at} extraction`)
    checkSources(p.extraction.sourceIds, `${at} extraction`)
  }
  if (p.groupId && !PRODUCT_IDS.has(p.groupId)) err(at, `unbekannte groupId „${p.groupId}“`)
  if (p.hazards) checkHazards(p.hazards, at)
}

function checkHazards(h: Hazards, at: string) {
  checkSources(h.sourceIds, `${at} hazards`)
  if (h.pictograms.includes("GHS06") && h.pictograms.includes("GHS07"))
    err(at, "GHS06 und GHS07 zusammen (CLP-Vorrangregel)")
  dupes(h.h.map((x) => x.code), `${at} H-Sätze`)
  dupes(h.p.map((x) => x.code), `${at} P-Sätze`)
  for (const s of h.h) if (!/^(H\d{3}[A-Za-z]{0,2}|EUH\d{3})$/.test(s.code)) err(at, `ungültiger H-Code „${s.code}“`)
  for (const s of h.p) if (!/^P\d{3}(\+P\d{3})*$/.test(s.code)) err(at, `ungültiger P-Code „${s.code}“`)
  const danger = h.h.some((s) => /^H(2[0-2]\d|24[01]|25[01]|26[01]|300|310|330|31[48]|334|340|350|360|370|372)/.test(s.code))
  if (danger && h.signalWord !== "Gefahr") warn(at, "H-Sätze deuten auf Signalwort „Gefahr“")
}

// Orte
dupes(HOTSPOTS.map((h) => h.id), "Orte")
for (const h of HOTSPOTS) {
  const at = `Ort ${h.id}`
  for (const c of h.countryIds) if (!COUNTRY_IDS.has(c)) err(at, `Land „${c}“ nicht in world-atlas`)
  for (const id of h.productIds ?? []) if (!PRODUCT_IDS.has(id)) err(at, `unbekanntes Produkt „${id}“`)
  checkPoint(h.lat, h.lon, h.countryIds, at)
  checkSources(h.sourceIds, at)
}

// Rohstoffe
dupes(MINING_SITES.map((m) => m.id), "Abbaugebiete")
for (const c of COMMODITIES) if (!PRODUCT_IDS.has(c.productId)) err(`Rohstoff ${c.id}`, `unbekanntes Produkt „${c.productId}“`)
for (const m of MINING_SITES) {
  const at = `Abbaugebiet ${m.id}`
  if (!/^[a-z0-9-]+$/.test(m.id)) err(at, "ID nur aus Kleinbuchstaben, Ziffern und Bindestrich")
  if (m.commodities.length === 0) err(at, "kein Rohstoff")
  for (const c of m.countryIds) if (!COUNTRY_IDS.has(c)) err(at, `Land „${c}“ nicht in world-atlas`)
  if (m.hotspotId && !HOTSPOT_IDS.has(m.hotspotId)) err(at, `unbekannter Ort „${m.hotspotId}“`)
  checkPoint(m.lat, m.lon, m.countryIds, at)
  checkSources(m.sourceIds, at)
}

// Wildtiere
dupes(ANIMALS.map((a) => a.id), "Tiere")
dupes(ANIMAL_SITES.map((a) => a.id), "Tierorte")
const ANIMAL_IDS = new Set(ANIMALS.map((a) => a.id))
for (const a of ANIMALS) {
  if (a.deathsPerYear) checkRange(a.deathsPerYear, `Tier ${a.id}`)
  checkSources(a.sourceIds, `Tier ${a.id}`)
  if (!ANIMAL_SITES.some((s) => s.animalId === a.id)) warn(`Tier ${a.id}`, "kein Ort auf dem Globus")
}
for (const t of ANIMAL_SITES) {
  const at = `Tierort ${t.id}`
  if (!ANIMAL_IDS.has(t.animalId)) err(at, `unbekanntes Tier „${t.animalId}“`)
  for (const c of t.countryIds) if (!COUNTRY_IDS.has(c)) err(at, `Land „${c}“ nicht in world-atlas`)
  if (t.hotspotId && !HOTSPOT_IDS.has(t.hotspotId)) err(at, `unbekannter Ort „${t.hotspotId}“`)
  checkPoint(t.lat, t.lon, t.countryIds, at)
  checkSources(t.sourceIds, at)
}

// Sprengstoffe einzeln
dupes(EXPLOSIVES.map((e) => e.id), "Sprengstoffe")
for (const e of EXPLOSIVES) {
  const at = `Sprengstoff ${e.id}`
  for (const id of e.productIds) if (!PRODUCT_IDS.has(id)) err(at, `unbekanntes Produkt „${id}“`)
  if (e.hazards) checkHazards(e.hazards, at)
  else if (!e.hazardNote) warn(at, "weder Einstufung noch Begründung")
  checkSources(e.sourceIds, at)
}

// Krankheitserreger
dupes(PATHOGENS.map((p) => p.id), "Erreger")
const PATHOGEN_IDS = new Set(PATHOGENS.map((p) => p.id))
for (const p of PATHOGENS) {
  const at = `Erreger ${p.id}`
  if (!/^[a-z0-9-]+$/.test(p.id)) err(at, "ID nur aus Kleinbuchstaben, Ziffern und Bindestrich")
  if (p.deathsPerYear) checkRange(p.deathsPerYear, `${at} deathsPerYear`)
  else if (!p.deathsNote) warn(at, "keine Zahl und keine Begründung")
  if (p.transmission.length === 0) err(at, "kein Übertragungsweg")
  dupes(p.transmission, `${at} Übertragungswege`)
  if (p.regions.length === 0) err(at, "keine regionale Aufschlüsselung")
  dupes(p.regions.map((r) => r.name), `${at} Regionen`)
  let share = 0
  for (const r of p.regions) {
    if (r.share !== null) {
      if (r.share < 0 || r.share > 1) err(`${at}/${r.name}`, `Anteil ${r.share} liegt nicht zwischen 0 und 1`)
      share += r.share
    }
    if (r.deathsPerYear) checkRange(r.deathsPerYear, `${at}/${r.name}`)
  }
  // Anteile sind gerundet; grobe Abweichungen deuten auf eine vergessene oder doppelte Region
  if (share > 0 && (share < 0.9 || share > 1.1))
    warn(at, `Summe der Regionalanteile ${Math.round(share * 100)} % statt rund 100 %`)
  if (p.r0 && !(p.r0.low <= p.r0.high)) err(at, "R₀-Spanne nicht geordnet")
  if (p.cfr && !(p.cfr.low <= p.cfr.high)) err(at, "Letalitätsspanne nicht geordnet")
  if (p.cfr && (p.cfr.low < 0 || p.cfr.high > 100)) err(at, "Letalität muss zwischen 0 und 100 % liegen")
  if (p.prevention.length === 0) err(at, "keine Vorbeugung genannt")
  for (const id of p.relatedIds ?? []) {
    if (!PATHOGEN_IDS.has(id)) err(at, `unbekannter verwandter Erreger „${id}“`)
    if (id === p.id) err(at, "verweist auf sich selbst")
  }
  for (const id of p.animalIds ?? []) if (!ANIMAL_IDS.has(id)) err(at, `unbekannte Tierart „${id}“`)
  for (const id of p.hotspotIds ?? []) if (!HOTSPOT_IDS.has(id)) err(at, `unbekannter Ort „${id}“`)
  if (p.riskGroup) used.add("trba")
  checkSources(p.sourceIds, at)
}

// Erreger auf dem Globus
dupes(PATHOGEN_SITES.map((s) => s.id), "Erregerorte")
for (const s of PATHOGEN_SITES) {
  const at = `Erregerort ${s.id}`
  if (!/^[a-z0-9-]+$/.test(s.id)) err(at, "ID nur aus Kleinbuchstaben, Ziffern und Bindestrich")
  if (!PATHOGEN_IDS.has(s.pathogenId)) err(at, `unbekannter Erreger „${s.pathogenId}“`)
  for (const c of s.countryIds) if (!COUNTRY_IDS.has(c)) err(at, `Land „${c}“ nicht in world-atlas`)
  if (s.hotspotId && !HOTSPOT_IDS.has(s.hotspotId)) err(at, `unbekannter Ort „${s.hotspotId}“`)
  checkPoint(s.lat, s.lon, s.countryIds, at)
  checkSources(s.sourceIds, at)
}

// Katastrophen
dupes(EVENTS.map((e) => e.id), "Katastrophen")
const EXPLOSIVE_IDS = new Set(EXPLOSIVES.map((e) => e.id))
for (const e of EVENTS) {
  const at = `Katastrophe ${e.id}`
  if (!/^[a-z0-9-]+$/.test(e.id)) err(at, "ID nur aus Kleinbuchstaben, Ziffern und Bindestrich")
  if (!/^\d{4}-\d{2}(-\d{2})?$/.test(e.date) || Number.isNaN(Date.parse(e.date))) err(at, `ungültiges Datum „${e.date}“`)
  if (e.deaths) checkRange(e.deaths, at)
  else if (!e.deathsNote) warn(at, "keine Zahl und keine Begründung")
  for (const c of e.countryIds) if (!COUNTRY_IDS.has(c)) err(at, `Land „${c}“ nicht in world-atlas`)
  for (const id of e.explosiveIds ?? []) if (!EXPLOSIVE_IDS.has(id)) err(at, `unbekannter Sprengstoff „${id}“`)
  for (const id of e.productIds ?? []) if (!PRODUCT_IDS.has(id)) err(at, `unbekanntes Produkt „${id}“`)
  if (e.hotspotId && !HOTSPOT_IDS.has(e.hotspotId)) err(at, `unbekannter Ort „${e.hotspotId}“`)
  checkPoint(e.lat, e.lon, e.countryIds, at)
  checkSources(e.sourceIds, at)
}

// Regionen
for (const t of REGION_THEMES) {
  dupes(t.categories.map((c) => c.id), `Thema ${t.id}`)
  dupes(t.categories.map((c) => String(c.slot)), `Thema ${t.id} Farbslots`)
  for (const c of t.categories)
    for (const id of c.productIds ?? []) if (!PRODUCT_IDS.has(id)) err(`Thema ${t.id}/${c.id}`, `unbekanntes Produkt „${id}“`)
}
dupes(REGION_PROFILES.map((r) => `${r.theme}/${r.countryId}`), "Regionen")
for (const r of REGION_PROFILES) {
  const at = `Region ${r.theme}/${r.country}`
  const theme = REGION_THEMES.find((t) => t.id === r.theme)
  if (!theme) err(at, "unbekanntes Thema")
  else if (!theme.categories.some((c) => c.id === r.category)) err(at, `unbekannte Kategorie „${r.category}“`)
  if (!COUNTRY_IDS.has(r.countryId)) err(at, `Land „${r.countryId}“ nicht in world-atlas`)
  for (const id of r.productIds ?? []) if (!PRODUCT_IDS.has(id)) err(at, `unbekanntes Produkt „${id}“`)
  for (const id of r.hotspotIds ?? []) if (!HOTSPOT_IDS.has(id)) err(at, `unbekannter Ort „${id}“`)
  if (r.facts.length === 0) err(at, "keine Fakten")
  checkSources(r.sourceIds, at)
}

for (const s of SOURCES) if (!used.has(s.id)) warn(`Quelle ${s.id}`, "wird nirgends verwendet")

for (const w of warnings) console.warn(`⚠ ${w}`)
for (const e of errors) console.error(`✖ ${e}`)
console.log(
  `\n${PRODUCTS.length} Produkte, ${HOTSPOTS.length} Orte, ${REGION_PROFILES.length} Länderprofile, ${MINING_SITES.length} Abbau- und Industriestandorte, ${ANIMALS.length} Tierarten an ${ANIMAL_SITES.length} Orten, ${EXPLOSIVES.length} Sprengstoffe, ${PATHOGENS.length} Erreger an ${PATHOGEN_SITES.length} Orten, ${EVENTS.length} Katastrophen, ${SOURCES.length} Quellen: ${errors.length} Fehler, ${warnings.length} Warnungen`
)
process.exit(errors.length ? 1 : 0)
