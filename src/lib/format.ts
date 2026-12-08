import type { Range } from "@/data/types"

const SUPERSCRIPT: Record<string, string> = {
  "-": "⁻",
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
}

const de = (opts: Intl.NumberFormatOptions) => new Intl.NumberFormat("de-DE", opts)

/** Zahl mit 2 signifikanten Stellen; sehr kleine Werte in Zehnerpotenz-Schreibweise. */
export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return "–"
  if (n === 0) return "0"
  const abs = Math.abs(n)
  if (abs >= 1_000_000) return de({ notation: "compact", maximumSignificantDigits: 3 }).format(n)
  if (abs >= 100) return de({ maximumFractionDigits: 0 }).format(n)
  if (abs >= 0.001) return de({ maximumSignificantDigits: 2 }).format(n)
  const exp = Math.floor(Math.log10(abs))
  const mantissa = n / 10 ** exp
  const sup = String(exp)
    .split("")
    .map((c) => SUPERSCRIPT[c] ?? c)
    .join("")
  return `${de({ maximumSignificantDigits: 2 }).format(mantissa)} × 10${sup}`
}

/** "1 Toter pro …": Kehrwert gut lesbar, z. B. "400.000" oder "1,2 Mrd.". */
export function formatInverse(deathsPerUnit: number): string {
  if (deathsPerUnit <= 0 || !Number.isFinite(deathsPerUnit)) return "–"
  const inv = 1 / deathsPerUnit
  if (inv < 1) return formatNumber(inv)
  if (inv >= 1_000_000) return de({ notation: "compact", maximumSignificantDigits: 2 }).format(inv)
  return de({ maximumSignificantDigits: 2 }).format(inv)
}

export function formatRange(r: Range): string {
  return `${formatNumber(r.low)} – ${formatNumber(r.high)}`
}

export function formatPercent(share: number): string {
  if (share > 0 && share < 0.005) return "< 1 %"
  return de({ style: "percent", maximumFractionDigits: 0 }).format(share)
}

