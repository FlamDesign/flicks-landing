import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./app-tokens.css"
import "./landing/landing.css"
import { App } from "./landing/app"

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>)
