import { SOURCE_BY_ID } from "@/data/sources"

/** Kompakte Quellenverweise, z. B. hinter einem Tabelleneintrag. */
export function SourceRefs({ ids }: { ids: string[] }) {
  return (
    <span className="text-xs text-muted-foreground">
      {ids.map((id, i) => {
        const s = SOURCE_BY_ID[id]
        if (!s) return null
        return (
          <span key={id}>
            {i > 0 && ", "}
            <a
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-2 hover:text-foreground hover:underline"
              title={s.title}
            >
              {s.publisher.replace(/\s*\(.*\)/, "")}
            </a>
          </span>
        )
      })}
    </span>
  )
}
