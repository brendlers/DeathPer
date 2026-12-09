import {
  BugIcon,
  DropletIcon,
  GlassWaterIcon,
  HandIcon,
  HeartIcon,
  PawPrintIcon,
  SproutIcon,
  TreesIcon,
  WindIcon,
  type LucideIcon,
} from "lucide-react"
import type { TransmissionId } from "@/data/pathogens"

/**
 * Symbol je Übertragungsweg. Getrennt von den Komponenten, weil die Fast-Refresh-Lint-Regel
 * in einer Komponentendatei keine weiteren Exporte erlaubt (wie bei globe/helpers.tsx).
 */
export const TRANSMISSION_ICON: Record<TransmissionId, LucideIcon> = {
  aerosol: WindIcon,
  troepfchen: DropletIcon,
  kontakt: HandIcon,
  "wasser-nahrung": GlassWaterIcon,
  vektor: BugIcon,
  blut: HeartIcon,
  sexuell: HeartIcon,
  "mutter-kind": SproutIcon,
  tier: PawPrintIcon,
  umwelt: TreesIcon,
}
