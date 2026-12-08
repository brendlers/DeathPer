import { useState } from "react"
import { Outlet } from "react-router"
import { Header } from "./Header"
import { Navbar } from "./Navbar"
import { Sidebar } from "./Sidebar"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-svh flex-col">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <Header onOpenMenu={() => setMobileOpen(true)} />
        <Navbar />
      </div>

      <div className="flex flex-1">
        <aside className="sticky top-[6.25rem] hidden h-[calc(100svh-6.25rem)] w-64 shrink-0 border-r lg:block">
          <Sidebar />
        </aside>

        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
            <Outlet />
          </div>
          <footer className="border-t px-4 py-4 text-xs text-muted-foreground sm:px-6 lg:px-8">
            Alle Zahlen sind Schätzungen mit großer Unsicherheit. Wenn dich Gedanken an den Tod
            belasten: Die TelefonSeelsorge ist rund um die Uhr erreichbar unter 0800 111 0 111.
          </footer>
        </main>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <Sidebar onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>
    </div>
  )
}
