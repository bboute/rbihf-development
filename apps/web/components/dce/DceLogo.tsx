import type { JSX } from "react"
import { StarMark } from "./StarMark"

/** Compact logo for the phone header and menu: the star with the name. */
export function DceLogo({ line1, line2, tone = "light" }: { line1: string; line2: string; tone?: "light" | "dark" }): JSX.Element {
  const fg = tone === "dark" ? "#FFFFFF" : "#16181C"
  const sub = tone === "dark" ? "#8C919A" : "#5A606B"
  const font = "var(--font-heading), 'Inter Tight', sans-serif"
  return (
    <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <StarMark size={34} tone={tone} />
      <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
        <span style={{ fontFamily: font, fontWeight: 600, fontSize: "14px", letterSpacing: "-0.01em", color: fg }}>{line1}</span>
        <span style={{ fontFamily: font, fontWeight: 400, fontSize: "14px", letterSpacing: "-0.01em", color: sub }}>{line2}</span>
      </span>
    </span>
  )
}
