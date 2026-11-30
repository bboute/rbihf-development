"use client"

import type { CSSProperties, FormEvent, JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import { useState } from "react"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"

type Topic = { id: string; label: string; to: string; subLabel?: string; subs: string[] }

const TOPICS: Topic[] = [
  { id: "tp", label: "Talent Pool", to: "Talent Pool Manager", subLabel: "Which category?", subs: ["U14", "U15", "U16", "Girls U14–16"] },
  { id: "nt", label: "National teams", to: "National Teams Manager", subLabel: "Which team?", subs: ["U18 Men", "U18 Women", "U20 Men"] },
  { id: "gk", label: "Goalie Development", to: "Head of Goalie Development", subs: [] },
  { id: "gen", label: "Something else", to: "Development Committee", subs: [] },
]

const chip = (on: boolean, small = false): CSSProperties => ({
  appearance: "none",
  font: "inherit",
  fontSize: small ? 14 : 15,
  fontWeight: 600,
  padding: small ? "8px 14px" : "11px 18px",
  cursor: "pointer",
  border: `1px solid ${on ? "#16181C" : "#D8DADE"}`,
  background: on ? "#16181C" : "#FFFFFF",
  color: on ? "#FFFFFF" : "#16181C",
})

const field: CSSProperties = {
  minHeight: 52, border: "1px solid #C9CCD1", background: "#FFFFFF", padding: "0 16px", font: "inherit",
  fontSize: 16, fontWeight: 400, color: "#16181C", boxSizing: "border-box", width: "100%",
}
const label: CSSProperties = { display: "flex", flexDirection: "column", gap: 8, fontSize: 14, fontWeight: 600 }

/** Submits to Netlify Forms (form "contact", declared in public/__forms.html). */
export function ContactForm(): JSX.Element {
  const [topicId, setTopicId] = useState("tp")
  const [sub, setSub] = useState("U14")
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const topic = TOPICS.find((t) => t.id === topicId) ?? TOPICS[0]!
  const to = topic.to + (topic.subs.length && sub ? ` (${sub})` : "")

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState("sending")
    const data = new FormData(e.currentTarget)
    data.set("form-name", "contact")
    data.set("topic", topic.label)
    data.set("detail", topic.subs.length ? sub : "")
    data.set("recipient", to)
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      })
      setState(res.ok ? "sent" : "error")
    } catch {
      setState("error")
    }
  }

  return (
    <section style={{ position: "relative", marginTop: -120, padding: "0 40px" }}>
      <div className="dce-panel-in" style={{ maxWidth: 1280, margin: "0 auto", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", display: "flex", flexWrap: "wrap" }}>
        <form name="contact" onSubmit={onSubmit} style={{ flex: "2 1 620px", padding: "48px 48px 44px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 28, borderRight: "1px solid #E5E6E9" }}>
          {state !== "sent" ? (
            <>
              <p hidden>
                <label>Do not fill this in: <input name="bot-field" /></label>
              </p>
              <fieldset style={{ margin: 0, padding: 0, border: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                <legend style={{ padding: 0, marginBottom: 12, fontFamily: HEAD, fontWeight: 600, fontSize: 24, letterSpacing: "-0.015em" }}>What is your question about?</legend>
                <div role="radiogroup" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {TOPICS.map((t) => (
                    <button key={t.id} type="button" role="radio" aria-checked={t.id === topicId} onClick={() => { setTopicId(t.id); setSub(t.subs[0] ?? "") }} style={chip(t.id === topicId)}>
                      {t.label}
                    </button>
                  ))}
                </div>
                {topic.subs.length ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 10, padding: "18px 20px", background: "#F6F4F3" }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{topic.subLabel}</span>
                    <div role="radiogroup" style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {topic.subs.map((s) => (
                        <button key={s} type="button" role="radio" aria-checked={s === sub} onClick={() => setSub(s)} style={chip(s === sub, true)}>
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </fieldset>
              <div className="dce-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px 24px" }}>
                <label style={label}>Your name<input name="name" type="text" required autoComplete="name" style={field} /></label>
                <label style={label}>Email<input name="email" type="email" required autoComplete="email" style={field} /></label>
                <label style={label}>You are
                  <select name="role" style={field} defaultValue="A parent">
                    <option>A parent</option><option>A player</option><option>A club coach</option><option>Other</option>
                  </select>
                </label>
                <label style={label}><span>Club <span style={{ fontWeight: 400, color: "#5A606B" }}>(optional)</span></span><input name="club" type="text" style={field} /></label>
                <label style={{ ...label, gridColumn: "1 / -1" }}>Your message<textarea name="message" required rows={6} style={{ ...field, minHeight: 160, padding: "14px 16px", resize: "vertical" }} /></label>
              </div>
              <label style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 14, lineHeight: 1.5, color: "#3E434B" }}>
                <input name="consent" type="checkbox" required value="yes" style={{ marginTop: 3, width: 18, height: 18, accentColor: "#16181C" }} />
                I agree that the RBIHF uses my details to answer this question.
              </label>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px" }}>
                <button type="submit" disabled={state === "sending"} style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 52, padding: "0 28px", background: "#16181C", color: "#FFFFFF", border: 0, font: "inherit", fontSize: 16, fontWeight: 600, cursor: "pointer", opacity: state === "sending" ? 0.6 : 1 }}>
                  {state === "sending" ? "Sending…" : `Send to ${to}`}
                </button>
                <span style={{ fontSize: 14, color: state === "error" ? "#C8102E" : "#5A606B" }}>
                  {state === "error" ? "Sending failed. Please try again in a moment." : "We answer within [3] working days."}
                </span>
              </div>
            </>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "24px 0" }}>
              <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 36, letterSpacing: "-0.03em" }}>Thank you, your message is on its way.</span>
              <span style={{ fontSize: 17, lineHeight: 1.6, color: "#3E434B" }}>It went to the {to}. You get an answer within [3] working days.</span>
              <button type="button" onClick={() => setState("idle")} style={{ alignSelf: "flex-start", background: "none", border: 0, padding: 0, font: "inherit", fontSize: 15, fontWeight: 600, color: "#16181C", textDecoration: "underline", textUnderlineOffset: 3, cursor: "pointer" }}>
                Send another message
              </button>
            </div>
          )}
        </form>
<aside style={{ flex: "1 1 340px", padding: "48px 40px 44px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "24px" }}>
<div style={{ padding: "20px 22px", background: "#F6F4F3", display: "flex", flexDirection: "column", gap: "8px" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "19px" }}>Before you write</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>Most answers are already in the FAQ. Invitations, registrations and costs are handled by email with selected players, not through this form.</span>
<Link href="/faq" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>Read the FAQ <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
<div>
<span style={{ display: "block", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B", paddingBottom: "6px", borderBottom: "2px solid #16181C" }}>Who reads your message</span>
<div style={{ display: "flex", gap: "16px", alignItems: "center", padding: "20px 0", borderBottom: "1px solid #E5E6E9" }}><span aria-hidden="true" style={{ flex: "0 0 56px", height: "56px", borderRadius: "50%", background: "#E5E6E9" }}></span><span style={{ display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>Talent Pool Manager</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "19px" }}>[Name]</span><span style={{ fontSize: "14px", color: "#5A606B" }}>Talent Pool U14–U16, Girls, selection day</span></span></div><div style={{ display: "flex", gap: "16px", alignItems: "center", padding: "20px 0", borderBottom: "1px solid #E5E6E9" }}><span aria-hidden="true" style={{ flex: "0 0 56px", height: "56px", borderRadius: "50%", background: "#E5E6E9" }}></span><span style={{ display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>National Teams Manager</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "19px" }}>[Name]</span><span style={{ fontSize: "14px", color: "#5A606B" }}>U18 Men, U18 Women, U20 Men, test days</span></span></div><div style={{ display: "flex", gap: "16px", alignItems: "center", padding: "20px 0", borderBottom: "1px solid #E5E6E9" }}><span aria-hidden="true" style={{ flex: "0 0 56px", height: "56px", borderRadius: "50%", background: "#E5E6E9" }}></span><span style={{ display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>Head of Goalie Development</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "19px" }}>[Name]</span><span style={{ fontSize: "14px", color: "#5A606B" }}>Goalie practices and camps</span></span></div>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "15px", color: "#3E434B" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B", marginBottom: "6px" }}>Royal Belgian Ice Hockey Federation</span>
<span>[Street and number]</span><span>[Postcode, city]</span><a href="#" style={{ fontWeight: 600, textDecoration: "none", marginTop: "6px" }}>rbihf.be ↗</a>
</div>
</aside>
      </div>
    </section>
  )
}
