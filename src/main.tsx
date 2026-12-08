import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router"
import "./index.css"
import App from "./App.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/*
      Ohne startTransition: Startseite und Globus aktualisieren sich in jedem Frame
      (Totenkopf, Eigendrehung). Diese Updates haben Vorrang vor einer Transition und
      würden den Seitenwechsel immer wieder abbrechen; Links reagierten dann kaum.
    */}
    <BrowserRouter basename={import.meta.env.BASE_URL} useTransitions={false}>
      <App />
    </BrowserRouter>
  </StrictMode>
)
