import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router"
import { DisclaimerGate } from "@/components/DisclaimerGate"
import { AppLayout } from "@/components/layout/AppLayout"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ComparePage } from "@/pages/ComparePage"
import { ExplorePage } from "@/pages/ExplorePage"
import { LandingPage } from "@/pages/LandingPage"
import { MethodologyPage } from "@/pages/MethodologyPage"
import { NotFoundPage } from "@/pages/NotFoundPage"
import { ProductPage } from "@/pages/ProductPage"

// Globus mit Weltkarte separat laden, damit das Haupt-Bundle klein bleibt
const GlobePage = lazy(() => import("@/pages/GlobePage").then((m) => ({ default: m.GlobePage })))
// Quellenseite und Sprengstoffe ziehen große Datensätze (Abbau, Tiere, Sprengstoffe) nach
const SourcesPage = lazy(() => import("@/pages/SourcesPage").then((m) => ({ default: m.SourcesPage })))
const ExplosivesPage = lazy(() =>
  import("@/pages/ExplosivesPage").then((m) => ({ default: m.ExplosivesPage }))
)
const ExplosivePage = lazy(() =>
  import("@/pages/ExplosivePage").then((m) => ({ default: m.ExplosivePage }))
)
// Erregerseiten ziehen die Tierdaten für die Überträger nach
const PathogensPage = lazy(() =>
  import("@/pages/PathogensPage").then((m) => ({ default: m.PathogensPage }))
)
const PathogenPage = lazy(() =>
  import("@/pages/PathogenPage").then((m) => ({ default: m.PathogenPage }))
)

export default function App() {
  return (
    <DisclaimerGate>
      <TooltipProvider delay={150}>
        <Routes>
          <Route index element={<LandingPage />} />
          <Route element={<AppLayout />}>
            <Route path="entdecken" element={<ExplorePage />} />
            <Route path="produkt/:id" element={<ProductPage />} />
            <Route path="vergleich" element={<ComparePage />} />
            <Route
              path="globus"
              element={
                <Suspense fallback={<p className="text-muted-foreground">Globus wird geladen …</p>}>
                  <GlobePage />
                </Suspense>
              }
            />
            <Route
              path="sprengstoffe"
              element={
                <Suspense fallback={<p className="text-muted-foreground">Wird geladen …</p>}>
                  <ExplosivesPage />
                </Suspense>
              }
            />
            <Route
            path="sprengstoff/:id"
            element={
              <Suspense fallback={<p className="text-muted-foreground">Wird geladen …</p>}>
                <ExplosivePage />
              </Suspense>
            }
          />
            <Route
              path="erreger"
              element={
                <Suspense fallback={<p className="text-muted-foreground">Wird geladen …</p>}>
                  <PathogensPage />
                </Suspense>
              }
            />
            <Route
              path="erreger/:id"
              element={
                <Suspense fallback={<p className="text-muted-foreground">Wird geladen …</p>}>
                  <PathogenPage />
                </Suspense>
              }
            />
            <Route path="methodik" element={<MethodologyPage />} />
            <Route
              path="quellen"
              element={
                <Suspense fallback={<p className="text-muted-foreground">Wird geladen …</p>}>
                  <SourcesPage />
                </Suspense>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </TooltipProvider>
    </DisclaimerGate>
  )
}
