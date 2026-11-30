"use client"

import type { CSSProperties, JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import { useUi } from "@/components/dce/UiProvider"
import { fmt } from "@/lib/copy/format"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"
const R = "#C8102E"

type Hit = { url: string; title: string; excerpt: string; section: Section }
type Section = "tp" | "nt" | "gk" | "cal" | "news" | "faq" | "page"

const SECTIONS: Array<{ id: "all" | Section; key: string }> = [
  { id: "all", key: "f_all" },
  { id: "tp", key: "f_talentPool" },
  { id: "nt", key: "f_nationalTeams" },
  { id: "gk", key: "f_goalies" },
  { id: "cal", key: "nav_calendar" },
  { id: "news", key: "nav_news" },
  { id: "faq", key: "nav_faq" },
]

const BADGE: Record<Section, string> = { tp: "s_badgePage", nt: "s_badgePage", gk: "s_badgePage", cal: "s_badgeDates", news: "s_badgeNews", faq: "s_badgeFaq", page: "s_badgePage" }

function sectionOf(raw: string): Section {
  const url = raw.replace(/^\/(nl|fr|en)(?=\/|$)/, "") || "/"
  if (url.startsWith("/talent-pool") || url.startsWith("/talentpools")) return "tp"
  if (url.startsWith("/national-teams")) return "nt"
  if (url.startsWith("/goalies")) return "gk"
  if (url.startsWith("/calendar")) return "cal"
  if (url.startsWith("/news")) return "news"
  if (url.startsWith("/faq")) return "faq"
  return "page"
}

function cleanUrl(raw: string): string {
  let u = raw.replace(/\.html(?=$|[#?])/, "")
  u = u.replace(/\/index(?=$|[#?])/, "/")
  return u || "/"
}

interface PagefindResult {
  data: () => Promise<{ url: string; excerpt: string; meta?: { title?: string } }>
}
interface Pagefind {
  init?: () => Promise<void>
  search: (q: string) => Promise<{ results: PagefindResult[] }>
}

let pagefindPromise: Promise<Pagefind | null> | null = null
function loadPagefind(): Promise<Pagefind | null> {
  if (!pagefindPromise) {
    const path = "/_next/static/pagefind/pagefind.js"
    pagefindPromise = import(/* webpackIgnore: true */ /* @vite-ignore */ path)
      .then(async (m: Pagefind) => {
        await m.init?.()
        return m
      })
      .catch(() => null)
  }
  return pagefindPromise
}

const tab = (on: boolean): CSSProperties => ({
  minHeight: 52, padding: 0, marginBottom: -1, background: "none", border: "none",
  borderBottom: `2px solid ${on ? R : "transparent"}`, font: "inherit", fontSize: 15, fontWeight: 600,
  cursor: "pointer", color: on ? "#16181C" : "#8C919A",
})

export function SiteSearch({ initialQuery = "" }: { initialQuery?: string }): JSX.Element {
  const { ui } = useUi()
  const router = useRouter()
  const input = useRef<HTMLInputElement>(null)
  const [q, setQ] = useState(initialQuery)
  const [hits, setHits] = useState<Hit[]>([])
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "unavailable">("idle")
  const [filter, setFilter] = useState<"all" | Section>("all")

  useEffect(() => {
    input.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.back()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [router])

  useEffect(() => {
    const term = q.trim()
    if (!term) {
      setHits([])
      setStatus("idle")
      return
    }
    let cancelled = false
    setStatus("loading")
    const t = setTimeout(async () => {
      const pf = await loadPagefind()
      if (cancelled) return
      if (!pf) {
        setStatus("unavailable")
        return
      }
      const res = await pf.search(term)
      const data = await Promise.all(res.results.slice(0, 20).map((r) => r.data()))
      if (cancelled) return
      setHits(
        data.map((d) => {
          const url = cleanUrl(d.url)
          return { url, title: d.meta?.title?.replace(/ — Development Center of Excellence$/, "") ?? url, excerpt: d.excerpt, section: sectionOf(url) }
        }),
      )
      setStatus("ready")
    }, 150)
    return () => {
      cancelled = true
      clearTimeout(t)
    }
  }, [q])

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: hits.length }
    for (const h of hits) c[h.section] = (c[h.section] ?? 0) + 1
    return c
  }, [hits])
  const shown = filter === "all" ? hits : hits.filter((h) => h.section === filter)

  return (
    <section style={{ position: "relative", minHeight: "80vh", background: "rgba(22,24,28,0.72)", padding: "72px 40px 120px" }}>
      <div role="dialog" aria-modal="true" aria-label="Search" style={{ maxWidth: 880, margin: "0 auto", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(18,19,22,0.25)", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "0 28px", borderBottom: "2px solid #16181C" }}>
          <span style={{ color: R, display: "flex" }}>
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M13 13l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </span>
          <input
            ref={input}
            type="search"
            aria-label={ui.nav_searchSite}
            placeholder={ui.s_placeholder}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            style={{ flex: "1 1 auto", minWidth: 0, minHeight: 84, border: 0, outline: "none", background: "transparent", fontFamily: HEAD, fontWeight: 600, fontSize: 30, letterSpacing: "-0.02em", color: "#16181C" }}
          />
          {q ? (
            <button type="button" onClick={() => { setQ(""); input.current?.focus() }} style={{ background: "none", border: 0, font: "inherit", fontSize: 14, fontWeight: 600, color: "#5A606B", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 3 }}>
              {ui.s_clear}
            </button>
          ) : null}
          <kbd style={{ padding: "3px 8px", border: "1px solid #D8DADE", borderRadius: 3, font: "inherit", fontSize: 12, color: "#5A606B" }}>Esc</kbd>
        </div>

        {hits.length ? (
          <div role="tablist" aria-label="Filter results" style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: "0 28px", borderBottom: "1px solid #E5E6E9" }}>
            {SECTIONS.filter((s) => s.id === "all" || counts[s.id]).map((s) => (
              <button key={s.id} type="button" role="tab" aria-selected={filter === s.id} onClick={() => setFilter(s.id)} style={tab(filter === s.id)}>
                {ui[s.key]} <span style={{ fontWeight: 500, color: "#8C919A" }}>{counts[s.id] ?? 0}</span>
              </button>
            ))}
          </div>
        ) : null}

        <ol style={{ listStyle: "none", margin: 0, padding: "8px 28px" }}>
          {status === "idle" ? (
            <li style={{ padding: "28px 0", fontSize: 16, color: "#5A606B" }}>{ui.s_hint}</li>
          ) : null}
          {status === "loading" && !hits.length ? <li style={{ padding: "28px 0", fontSize: 16, color: "#5A606B" }}>{ui.s_searching}</li> : null}
          {status === "unavailable" ? (
            <li style={{ padding: "28px 0", fontSize: 16, color: "#5A606B" }}>{ui.s_unavailable}</li>
          ) : null}
          {status === "ready" && !shown.length ? (
            <li style={{ padding: "28px 0", fontSize: 16, color: "#5A606B" }}>
              {fmt(ui.s_nothing, { q })} <Link href="/faq">{ui.s_browseFaq}</Link>.
            </li>
          ) : null}
          {shown.map((h) => (
            <li key={h.url} style={{ padding: "22px 0", borderBottom: "1px solid #E5E6E9" }}>
              <Link href={h.url} style={{ display: "flex", gap: 20, textDecoration: "none", color: "#16181C" }}>
                <span style={{ flex: "0 0 64px", height: 24, marginTop: 2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B", border: "1px solid #D8DADE" }}>
                  {ui[BADGE[h.section]]}
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 20, letterSpacing: "-0.015em" }}>{h.title}</span>
                  <span className="dce-search-excerpt" style={{ fontSize: 15, lineHeight: 1.55, color: "#3E434B" }} dangerouslySetInnerHTML={{ __html: h.excerpt }} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
