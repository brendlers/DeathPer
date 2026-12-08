import { XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function TagPicker({
  tags,
  selected,
  available,
  onToggle,
  onClear,
}: {
  tags: { tag: string; count: number }[]
  selected: string[]
  /** Tags, die in Kombination mit der aktuellen Auswahl noch Treffer liefern. */
  available: Set<string>
  onToggle: (tag: string) => void
  onClear: () => void
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {tags.map(({ tag, count }) => {
          const active = selected.includes(tag)
          const disabled = !active && !available.has(tag)
          return (
            <button
              key={tag}
              type="button"
              onClick={() => onToggle(tag)}
              disabled={disabled}
              aria-pressed={active}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors",
                active
                  ? "border-foreground bg-foreground text-background"
                  : "hover:bg-muted",
                disabled && "cursor-not-allowed opacity-35 hover:bg-transparent"
              )}
            >
              {tag}
              <span
                className={cn(
                  "text-xs tabular-nums",
                  active ? "text-background/70" : "text-muted-foreground"
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>
      {selected.length > 0 && (
        <Button variant="ghost" size="sm" onClick={onClear}>
          <XIcon /> Auswahl zurücksetzen
        </Button>
      )}
    </div>
  )
}
