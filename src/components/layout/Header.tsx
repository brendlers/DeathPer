import { MenuIcon, MoonIcon, SearchIcon, SkullIcon, SunIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate, useSearchParams } from "react-router"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Header({ onOpenMenu }: { onOpenMenu: () => void }) {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  const onExplore = location.pathname === "/entdecken"
  const q = onExplore ? (params.get("q") ?? "") : ""

  function onSearch(value: string) {
    const next = new URLSearchParams(onExplore ? params : undefined)
    if (value) next.set("q", value)
    else next.delete("q")
    navigate({ pathname: "/entdecken", search: next.toString() }, { replace: onExplore })
  }

  return (
    <header className="flex h-14 items-center gap-2 border-b px-3 sm:gap-3 sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onOpenMenu}
        aria-label="Navigation öffnen"
      >
        <MenuIcon />
      </Button>

      <Link to="/" className="flex items-center gap-2">
        <SkullIcon className="size-5 text-destructive" />
        <span className="font-semibold tracking-tight">DeathPer</span>
        <span className="hidden text-sm text-muted-foreground sm:inline">Tote pro Produkt</span>
      </Link>

      <div className="ml-auto flex min-w-0 items-center gap-1 sm:gap-2">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Suchen …"
            className="w-32 pl-8 sm:w-64"
            value={q}
            onChange={(e) => onSearch(e.target.value)}
            aria-label="Produkt suchen"
          />
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setDark((d) => !d)}
          aria-label={dark ? "Helles Design" : "Dunkles Design"}
        >
          {dark ? <SunIcon /> : <MoonIcon />}
        </Button>
      </div>
    </header>
  )
}
