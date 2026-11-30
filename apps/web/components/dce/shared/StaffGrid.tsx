import type { JSX } from "react"
import type { StaffCard } from "@/lib/cms/extras"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"

/** Staff cards. Uses the staff linked to this page in Sanity; until there are
    any, shows the cards from the page texts. */
export function StaffGrid({ staff, fallback }: { staff: StaffCard[]; fallback: Array<[string?, string?, string?]> }): JSX.Element {
  const cards = staff.length
    ? staff.map((s) => ({ name: s.name, role: s.role, label: s.label, photo: s.photo }))
    : fallback.map(([name, role, label]) => ({ name: name ?? "", role: role ?? "", label: label ?? "", photo: undefined }))
  return (
    <div style={{ display: "flex", flexWrap: "wrap", rowGap: "48px" }}>
      {cards.map((s, i) => (
        <div key={i} style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
          <div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative", overflow: "hidden" }}>
            {s.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={s.photo} alt={s.name} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            ) : null}
          </div>
          <span style={{ marginTop: "22px", fontFamily: HEAD, fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{s.name}</span>
          {s.role ? <span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>{s.role}</span> : null}
          {s.label ? (
            <span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{s.label}</span>
          ) : null}
        </div>
      ))}
    </div>
  )
}
