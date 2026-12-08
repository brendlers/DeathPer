import { useMemo } from "react"
import { useSearchParams } from "react-router"
import { ProductCard } from "@/components/ProductCard"
import { TagPicker } from "@/components/TagPicker"
import { ALL_TAGS, PRODUCTS } from "@/data/products"

export function ExplorePage() {
  const [params, setParams] = useSearchParams()
  const selected = useMemo(() => params.get("tags")?.split(",").filter(Boolean) ?? [], [params])
  const query = (params.get("q") ?? "").trim().toLowerCase()

  const results = PRODUCTS.filter(
    (p) =>
      selected.every((t) => p.tags.includes(t)) &&
      (!query ||
        p.name.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query)))
  )
  const available = new Set(results.flatMap((p) => p.tags))

  function setTags(tags: string[]) {
    const next = new URLSearchParams(params)
    if (tags.length) next.set("tags", tags.join(","))
    else next.delete("tags")
    setParams(next, { replace: true })
  }

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Was kostet es wirklich?</h1>
        <p className="max-w-2xl text-muted-foreground">
          DeathPer rechnet Todesfälle in Lieferketten und bei der Nutzung auf einzelne Produkte um:
          pro Karat, pro Gramm, pro Line, pro Schachtel. Wähle Tags, um die Auswahl einzugrenzen.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">Tags</h2>
        <TagPicker
          tags={ALL_TAGS}
          selected={selected}
          available={available}
          onToggle={(t) =>
            setTags(selected.includes(t) ? selected.filter((x) => x !== t) : [...selected, t])
          }
          onClear={() => setTags([])}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          {results.length} {results.length === 1 ? "Produkt" : "Produkte"}
          {query && <> für „{params.get("q")}“</>}
        </h2>
        {results.length === 0 ? (
          <p className="text-muted-foreground">Keine Produkte für diese Auswahl.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} activeTags={selected} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
