import { useNavigate } from "react-router"
import { OverviewGlobe } from "@/components/globe/OverviewLayer"

/** Globus für die Startseite: alle Punktebenen; ein Klick öffnet den Punkt auf der Globus-Seite. */
export default function LandingGlobe() {
  const navigate = useNavigate()
  return <OverviewGlobe onOpen={(href) => navigate(href)} />
}
