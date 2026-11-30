"use client"

import type { CSSProperties, JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import { useState } from "react"
import type { Copy } from "@/lib/copy"
import { fmt } from "@/lib/copy/format"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"
const R = "#C8102E"

export interface FaqTopic {
  id: string
  title: string
  link: string
  href: string
  items: Array<{ q: string; a: string }>
}

/** Topic structure; the questions and answers themselves are page texts (faq). */
const STRUCTURE: Array<{ id: string; href: string; count: number }> = [
  { id: "tp", href: "/talent-pool", count: 4 },
  { id: "nt", href: "/national-teams", count: 3 },
  { id: "gk", href: "/goalies", count: 2 },
  { id: "pr", href: "/talent-pool#practical", count: 4 },
  { id: "cl", href: "/talent-pool#club-coaches", count: 2 },
]

/** Topics with their questions. Questions come from Sanity (faqItem) when
    editors have added any; otherwise from the page texts. */
export function faqTopicsFrom(c: Copy, cms: Array<{ topic: string; q: string; a: string }> = []): FaqTopic[] {
  return STRUCTURE.map(({ id, href, count }) => ({
    id,
    href,
    title: c[`${id}_title`] ?? "",
    link: c[`${id}_link`] ?? "",
    items: cms.length
      ? cms.filter((x) => x.topic === id).map(({ q, a }) => ({ q, a }))
      : Array.from({ length: count }, (_, i) => ({ q: c[`${id}_q${i + 1}`] ?? "", a: c[`${id}_a${i + 1}`] ?? "" })).filter((x) => x.q),
  }))
}

const arrow = (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke={R} strokeWidth="1.6" /></svg>
)

const linkBtn: CSSProperties = {
  display: "flex", alignItems: "center", gap: 8, background: "none", border: 0, padding: 0,
  font: "inherit", fontSize: 15, fontWeight: 600, color: "#16181C", cursor: "pointer",
}

export function FaqTopics({ c, items = [] }: { c: Copy; items?: Array<{ topic: string; q: string; a: string }> }): JSX.Element {
  const topics = faqTopicsFrom(c, items)
  const [topic, setTopic] = useState<string | null>(null)
  const [open, setOpen] = useState<number | null>(null)
  const pick = (id: string | null, i: number | null = null) => {
    setTopic(id)
    setOpen(i)
    if (typeof window !== "undefined") document.getElementById("faq-topics")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }
  const cur = topics.find((t) => t.id === topic) ?? topics[0]

  return (
    <section id="faq-topics" style={{ padding: "0 40px", scrollMarginTop: 24 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "96px 36px 120px", boxSizing: "border-box" }}>
        {!topic || !cur ? (
          <>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 32px", marginBottom: 48 }}>
              <h2 className="dce-h2" style={{ margin: "0 auto 0 0", fontFamily: HEAD, fontWeight: 600, fontSize: 44, letterSpacing: "-0.03em", lineHeight: 1 }}>{c.q001}</h2>
              <Link href="/search" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 48, padding: "0 18px", border: "1px solid #D8DADE", fontSize: 15, color: "#5A606B", textDecoration: "none" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M13 13l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                {c.q002}
              </Link>
            </div>
            <div className="dce-grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "56px 40px" }}>
              {topics.map((g) => (
                <div key={g.id} className="dce-reveal" style={{ display: "flex", flexDirection: "column", borderTop: "2px solid #16181C" }}>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, padding: "22px 0 10px" }}>
                    <h3 style={{ margin: 0, fontFamily: HEAD, fontWeight: 600, fontSize: 28, letterSpacing: "-0.025em", lineHeight: 1.1 }}>{g.title}</h3>
                    <span style={{ fontSize: 13, color: "#5A606B", whiteSpace: "nowrap" }}>
                      {fmt(g.items.length === 1 ? c.q_count1 : c.q_countN, { n: g.items.length })}
                    </span>
                  </div>
                  <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {g.items.slice(0, 3).map((q, i) => (
                      <li key={q.q} style={{ borderBottom: "1px solid #E5E6E9" }}>
                        <button type="button" onClick={() => pick(g.id, i)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, padding: "16px 0", background: "none", border: 0, font: "inherit", fontSize: 16, lineHeight: 1.4, color: "#16181C", textAlign: "left", cursor: "pointer" }}>
                          {q.q}
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" style={{ flexShrink: 0 }}><path d="M6 3l5 5-5 5" fill="none" stroke="#8C919A" strokeWidth="1.6" /></svg>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button type="button" onClick={() => pick(g.id)} style={{ ...linkBtn, alignSelf: "flex-start", marginTop: 18 }}>
                    {fmt(c.q_allN, { n: g.items.length })} {arrow}
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "40px 72px", alignItems: "flex-start" }}>
            <nav aria-label="Topics" style={{ flex: "0 0 260px", position: "sticky", top: 32, display: "flex", flexDirection: "column" }}>
              <button type="button" onClick={() => pick(null)} style={{ ...linkBtn, alignSelf: "flex-start", marginBottom: 24 }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke={R} strokeWidth="1.6" /></svg>
                {c.q003}
              </button>
              {topics.map((t) => {
                const on = t.id === cur.id
                return (
                  <button key={t.id} type="button" aria-current={on ? "true" : undefined} onClick={() => pick(t.id)} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "14px 0 14px 16px", background: "none", border: 0, borderLeft: `2px solid ${on ? R : "#E5E6E9"}`, font: "inherit", fontSize: 16, fontWeight: 600, textAlign: "left", cursor: "pointer", color: on ? "#16181C" : "#5A606B" }}>
                    {t.title}
                    <span style={{ fontWeight: 500, color: "#8C919A" }}>{t.items.length}</span>
                  </button>
                )
              })}
            </nav>
            <div style={{ flex: "1 1 600px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "12px 24px", marginBottom: 24 }}>
                <h2 className="dce-h2" style={{ margin: "0 auto 0 0", fontFamily: HEAD, fontWeight: 600, fontSize: 48, letterSpacing: "-0.035em", lineHeight: 1 }}>{cur.title}</h2>
                <Link href={cur.href} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>
                  {cur.link} {arrow}
                </Link>
              </div>
              <div style={{ borderTop: "2px solid #16181C" }}>
                {cur.items.map((q, i) => {
                  const isOpen = open === i
                  return (
                    <div key={q.q} style={{ borderBottom: "1px solid #D8DADE" }}>
                      <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, padding: "24px 0", background: "none", border: 0, font: "inherit", fontFamily: HEAD, fontWeight: 600, fontSize: 20, letterSpacing: "-0.01em", color: "#16181C", textAlign: "left", cursor: "pointer" }}>
                        {q.q}
                        <span aria-hidden="true" style={{ display: "flex", flexShrink: 0, transition: "transform .2s", transform: `rotate(${isOpen ? 45 : 0}deg)` }}>
                          <svg width="18" height="18" viewBox="0 0 20 20"><path d="M10 4v12M4 10h12" stroke={R} strokeWidth="2" /></svg>
                        </span>
                      </button>
                      {isOpen ? <p style={{ margin: "0 0 24px", maxWidth: 680, fontSize: 16, lineHeight: 1.65, color: "#3E434B" }}>{q.a}</p> : null}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
