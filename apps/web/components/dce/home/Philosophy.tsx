import Link from "@/components/dce/LocaleLink"
import type { JSX } from "react"
import type { Copy } from "@/lib/copy"
import { StarMark } from "@/components/dce/StarMark"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"
const BRAND = "#C8102E"

/* Dark break on the home page: the federation's philosophy in one line and
   three principles, with the DCE star as a large watermark. */
export function Philosophy({ c }: { c: Copy }): JSX.Element {
  const principles: Array<[string | undefined, string | undefined]> = [
    [c.f003, c.f004],
    [c.f005, c.f006],
    [c.f007, c.f008],
  ]
  return (
    <section style={{ position: "relative", overflow: "hidden", background: "#16181C", color: "#FFFFFF", padding: "0 40px" }}>
      <svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
        <defs>
          <pattern id="philDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
          <linearGradient id="philDotsFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.65" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
          <mask id="philDotsMask"><rect width="100%" height="100%" fill="url(#philDotsFade)" /></mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#philDots)" opacity="0.18" mask="url(#philDotsMask)" />
      </svg>

      {/* The star, large and quiet, bleeding off the right edge. */}
      <div aria-hidden="true" className="dce-phil-star" style={{ position: "absolute", right: "-220px", top: "50%", transform: "translateY(-50%) rotate(-8deg)", opacity: 0.05, pointerEvents: "none" }}>
        <StarMark size={720} tone="dark" />
      </div>

      <div className="dce-reveal" style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "136px 36px 120px", boxSizing: "border-box" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "13px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C9CCD1" }}>
          <span aria-hidden="true" style={{ width: "28px", height: "3px", background: BRAND }}></span>
          {c.f001}
        </span>
        <p className="dce-h2" style={{ margin: "32px 0 0", fontFamily: HEAD, fontWeight: 600, fontSize: "72px", lineHeight: "1.0", letterSpacing: "-0.04em", maxWidth: "980px" }}>
          {c.f002}
        </p>

        <ol className="dce-phil-list" style={{ listStyle: "none", padding: 0, display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", margin: "88px 0 0" }}>
          {principles.map(([title, text], i) => (
            <li key={i} className="dce-phil-item" style={{ position: "relative", padding: "36px 40px 8px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}>
              <span aria-hidden="true" className="dce-phil-bar" style={{ position: "absolute", left: 0, top: "-1px", height: "3px", width: "40px", background: BRAND, transition: "width 0.4s ease" }} />
              <span style={{ display: "block", fontFamily: HEAD, fontWeight: 600, fontSize: "14px", color: BRAND, letterSpacing: "0.04em" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span style={{ display: "block", marginTop: "14px", fontFamily: HEAD, fontWeight: 600, fontSize: "26px", lineHeight: 1.15, letterSpacing: "-0.02em" }}>{title}</span>
              <span style={{ display: "block", marginTop: "12px", fontSize: "16px", lineHeight: "1.6", color: "#AEB2BA", maxWidth: "340px" }}>{text}</span>
            </li>
          ))}
        </ol>

        <Link href="/pathway" className="dce-phil-link" style={{ display: "inline-flex", alignItems: "center", gap: "12px", marginTop: "56px", padding: "14px 22px", border: "1px solid rgba(255,255,255,0.35)", color: "#FFFFFF", fontWeight: 600, fontSize: "15px", textDecoration: "none" }}>
          {c.f009}
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke={BRAND} strokeWidth="1.6" /></svg>
        </Link>
      </div>
    </section>
  )
}
