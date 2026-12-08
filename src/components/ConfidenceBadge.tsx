import { Badge } from "@/components/ui/badge"
import { CONFIDENCE_LABEL } from "@/data/causes"
import type { Confidence } from "@/data/types"

const BARS: Record<Confidence, number> = { "sehr-niedrig": 1, niedrig: 2, mittel: 3, hoch: 4 }

export function ConfidenceBadge({ value }: { value: Confidence }) {
  const n = BARS[value]
  return (
    <Badge variant="outline" className="gap-1.5" title="Wie belastbar die Zahlen sind">
      <span className="flex items-end gap-px" aria-hidden>
        {[1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={i <= n ? "bg-foreground" : "bg-muted-foreground/30"}
            style={{ width: 2, height: 3 + i * 2 }}
          />
        ))}
      </span>
      {CONFIDENCE_LABEL[value]}
    </Badge>
  )
}
