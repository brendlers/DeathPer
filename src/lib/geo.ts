import { geoArea, geoCentroid } from "d3-geo"
import type { FeatureCollection, Geometry, MultiPolygon, Polygon } from "geojson"
import { feature } from "topojson-client"
import type { GeometryCollection, Topology } from "topojson-specification"
import world from "world-atlas/countries-110m.json"

const topology = world as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>

export const COUNTRIES = feature(topology, topology.objects.countries) as FeatureCollection<
  Geometry,
  { name: string }
>

/** [Längengrad, Breitengrad] */
export type LonLat = [number, number]

/**
 * Mittelpunkt eines Landes für die Kamerafahrt. Bei Ländern mit Überseegebieten
 * (Frankreich, USA) zählt nur die größte Fläche.
 */
export function countryCentroid(id: string): LonLat | null {
  const f = COUNTRIES.features.find((c) => String(c.id) === id)
  if (!f) return null
  const g = f.geometry
  if (g.type === "MultiPolygon") {
    const parts = (g as MultiPolygon).coordinates.map(
      (coordinates) => ({ type: "Polygon", coordinates }) as Polygon
    )
    const largest = parts.reduce((a, b) => (geoArea(b) > geoArea(a) ? b : a))
    return geoCentroid(largest) as LonLat
  }
  return geoCentroid(f) as LonLat
}
