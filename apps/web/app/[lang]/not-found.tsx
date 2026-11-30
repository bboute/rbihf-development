import type { JSX } from "react"
import Link from "@/components/dce/LocaleLink"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"

export default function NotFound(): JSX.Element {
  return (
    <main className="dce-page" style={{ background: "#16181C", color: "#FFFFFF", padding: "0 40px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "160px 36px 180px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 24 }}>
        <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C8102E" }}>404</span>
        <h1 className="dce-h1" style={{ margin: 0, fontFamily: HEAD, fontWeight: 600, fontSize: 88, lineHeight: 0.95, letterSpacing: "-0.04em" }}>Off the ice.</h1>
        <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: "#C9CCD1", maxWidth: 560 }}>
          This page does not exist (anymore). Pagina niet gevonden. Page introuvable.
        </p>
        <Link href="/" style={{ alignSelf: "flex-start", marginTop: 12, display: "inline-flex", alignItems: "center", minHeight: 52, padding: "0 26px", background: "#FFFFFF", color: "#16181C", textDecoration: "none", fontSize: 16, fontWeight: 600 }}>
          Home
        </Link>
      </div>
    </main>
  )
}
