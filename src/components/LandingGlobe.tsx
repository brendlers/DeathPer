import { useState } from "react"
import { useNavigate } from "react-router"
import { Globe, SeverityLegend } from "@/components/Globe"
import { hotspotPoint } from "@/components/globe/helpers"
import { HOTSPOTS } from "@/data/hotspots"

const POINTS = HOTSPOTS.map(hotspotPoint)

/** Globus für die Startseite: Klick auf einen Ort öffnet ihn auf der Globus-Seite. */
export default function LandingGlobe() {
  const navigate = useNavigate()
  const [hoverId, setHoverId] = useState<string | null>(null)

  return (
    <Globe
      points={POINTS}
      selectedId={null}
      hoverId={hoverId}
      onHover={setHoverId}
      onSelect={(id) => navigate(`/globus?ort=${encodeURIComponent(id)}`)}
      focus={null}
      legend={<SeverityLegend />}
    />
  )
}
