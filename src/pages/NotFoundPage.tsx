import { Link } from "react-router"
import { Button } from "@/components/ui/button"

export function NotFoundPage() {
  return (
    <div className="space-y-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Nicht gefunden</h1>
      <p className="text-muted-foreground">Diese Seite gibt es nicht.</p>
      <Button nativeButton={false} render={<Link to="/entdecken" />}>Zur Übersicht</Button>
    </div>
  )
}
