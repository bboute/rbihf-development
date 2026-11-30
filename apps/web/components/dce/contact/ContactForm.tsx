"use client"

import type { CSSProperties, FormEvent, JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import { useState } from "react"
import type { Copy } from "@/lib/copy"
import { fmt } from "@/lib/copy/format"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"

type Topic = { id: string; label: string; to: string; subLabel?: string; subs: string[] }

const topicsFrom = (c: Copy): Topic[] => [
  { id: "tp", label: c.ct_tp ?? "", to: c.ct_to_tp ?? "", subLabel: c.ct_sub_tp, subs: ["U14", "U15", "U16", c.ct_girls ?? "Girls U14–16"] },
  { id: "nt", label: c.ct_nt ?? "", to: c.ct_to_nt ?? "", subLabel: c.ct_sub_nt, subs: ["U18 Men", "U18 Women", "U20 Men"] },
  { id: "gk", label: c.ct_gk ?? "", to: c.ct_to_gk ?? "", subs: [] },
  { id: "gen", label: c.ct_gen ?? "", to: c.ct_to_gen ?? "", subs: [] },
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
export interface ContactPerson { name: string; photo?: string }

/** Avatar circle; shows the staff photo when Sanity has one. */
function avatar(p?: ContactPerson): CSSProperties {
  return { flex: "0 0 56px", height: "56px", borderRadius: "50%", background: p?.photo ? `#E5E6E9 center / cover url(${p.photo})` : "#E5E6E9" }
}

export function ContactForm({ c, people = {} }: { c: Copy; people?: Partial<Record<"tp" | "nt" | "gk", ContactPerson>> }): JSX.Element {
  const TOPICS = topicsFrom(c)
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
                <label>{c.f001}{" "}<input name="bot-field" /></label>
              </p>
              <fieldset style={{ margin: 0, padding: 0, border: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                <legend style={{ padding: 0, marginBottom: 12, fontFamily: HEAD, fontWeight: 600, fontSize: 24, letterSpacing: "-0.015em" }}>{c.f002}</legend>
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
                <label style={label}>{c.f003}<input name="name" type="text" required autoComplete="name" style={field} /></label>
                <label style={label}>{c.f004}<input name="email" type="email" required autoComplete="email" style={field} /></label>
                <label style={label}>{c.f005}
                  <select name="role" style={field} defaultValue="A parent">
                    <option>{c.f006}</option><option>{c.f007}</option><option>{c.f008}</option><option>{c.f009}</option>
                  </select>
                </label>
                <label style={label}><span>{c.f010}{" "}<span style={{ fontWeight: 400, color: "#5A606B" }}>{c.f011}</span></span><input name="club" type="text" style={field} /></label>
                <label style={{ ...label, gridColumn: "1 / -1" }}>{c.f012}<textarea name="message" required rows={6} style={{ ...field, minHeight: 160, padding: "14px 16px", resize: "vertical" }} /></label>
              </div>
              <label style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 14, lineHeight: 1.5, color: "#3E434B" }}>
                <input name="consent" type="checkbox" required value="yes" style={{ marginTop: 3, width: 18, height: 18, accentColor: "#16181C" }} />
                {c.f013}
              </label>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px" }}>
                <button type="submit" disabled={state === "sending"} style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 52, padding: "0 28px", background: "#16181C", color: "#FFFFFF", border: 0, font: "inherit", fontSize: 16, fontWeight: 600, cursor: "pointer", opacity: state === "sending" ? 0.6 : 1 }}>
                  {state === "sending" ? c.ct_sending : fmt(c.ct_send, { to })}
                </button>
                <span style={{ fontSize: 14, color: state === "error" ? "#C8102E" : "#5A606B" }}>
                  {state === "error" ? c.ct_failed : c.ct_answer}
                </span>
              </div>
            </>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "24px 0" }}>
              <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 36, letterSpacing: "-0.03em" }}>{c.f014}</span>
              <span style={{ fontSize: 17, lineHeight: 1.6, color: "#3E434B" }}>{fmt(c.ct_sentTo, { to })}</span>
              <button type="button" onClick={() => setState("idle")} style={{ alignSelf: "flex-start", background: "none", border: 0, padding: 0, font: "inherit", fontSize: 15, fontWeight: 600, color: "#16181C", textDecoration: "underline", textUnderlineOffset: 3, cursor: "pointer" }}>
                {c.f015}
              </button>
            </div>
          )}
        </form>
<aside style={{ flex: "1 1 340px", padding: "48px 40px 44px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "24px" }}>
<div style={{ padding: "20px 22px", background: "#F6F4F3", display: "flex", flexDirection: "column", gap: "8px" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "19px" }}>{c.f016}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>{c.f017}</span>
<Link href="/faq" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.f018}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
<div>
<span style={{ display: "block", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B", paddingBottom: "6px", borderBottom: "2px solid #16181C" }}>{c.f019}</span>
<div style={{ display: "flex", gap: "16px", alignItems: "center", padding: "20px 0", borderBottom: "1px solid #E5E6E9" }}><span aria-hidden="true" style={avatar(people.tp)}></span><span style={{ display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>{c.f020}</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "19px" }}>{people.tp?.name || c.f021}</span><span style={{ fontSize: "14px", color: "#5A606B" }}>{c.f022}</span></span></div><div style={{ display: "flex", gap: "16px", alignItems: "center", padding: "20px 0", borderBottom: "1px solid #E5E6E9" }}><span aria-hidden="true" style={avatar(people.nt)}></span><span style={{ display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>{c.f023}</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "19px" }}>{people.nt?.name || c.f024}</span><span style={{ fontSize: "14px", color: "#5A606B" }}>{c.f025}</span></span></div><div style={{ display: "flex", gap: "16px", alignItems: "center", padding: "20px 0", borderBottom: "1px solid #E5E6E9" }}><span aria-hidden="true" style={avatar(people.gk)}></span><span style={{ display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>{c.f026}</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "19px" }}>{people.gk?.name || c.f027}</span><span style={{ fontSize: "14px", color: "#5A606B" }}>{c.f028}</span></span></div>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "15px", color: "#3E434B" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B", marginBottom: "6px" }}>{c.f029}</span>
<span>{c.f030}</span><span>{c.f031}</span><a href="#" style={{ fontWeight: 600, textDecoration: "none", marginTop: "6px" }}>{c.f032}</a>
</div>
</aside>
      </div>
    </section>
  )
}
