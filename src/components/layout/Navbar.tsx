import { NavLink } from "react-router"
import { cn } from "@/lib/utils"

const LINKS = [
  { to: "/entdecken", label: "Entdecken" },
  { to: "/vergleich", label: "Vergleich" },
  { to: "/globus", label: "Globus" },
  { to: "/sprengstoffe", label: "Sprengstoffe" },
  { to: "/methodik", label: "Methodik" },
  { to: "/quellen", label: "Quellen" },
]

export function Navbar() {
  return (
    <nav className="flex h-11 items-center gap-1 overflow-x-auto border-b px-2 sm:px-4">
      {LINKS.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          className={({ isActive }) =>
            cn(
              "rounded-md px-3 py-1.5 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              isActive && "bg-muted font-medium text-foreground"
            )
          }
        >
          {l.label}
        </NavLink>
      ))}
    </nav>
  )
}
