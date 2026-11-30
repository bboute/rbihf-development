"use client"

import type { CSSProperties, JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import { useMemo, useState } from "react"
import { categoryLabel, postDate, postHref, programmesOf, type NewsPost, type Programme } from "./newsUtils"
import { useUi } from "@/components/dce/UiProvider"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"
const R = "#C8102E"

const FILTERS: Array<{ id: "all" | Programme; key: string }> = [
  { id: "all", key: "f_all" },
  { id: "tp", key: "f_talentPool" },
  { id: "nt", key: "f_nationalTeams" },
  { id: "gk", key: "f_goalieDevelopment" },
  { id: "cl", key: "f_clubCoaches" },
]

const tab = (on: boolean): CSSProperties => ({
  minHeight: 48, padding: 0, marginBottom: -1, background: "none", border: "none",
  borderBottom: `2px solid ${on ? R : "transparent"}`, fontFamily: HEAD, fontWeight: 600, fontSize: 18,
  letterSpacing: "-0.01em", cursor: "pointer", color: on ? "#16181C" : "#8C919A",
})

const image = (url?: string | null): CSSProperties => ({
  background: url ? `#3A3F47 url(${url}) center / cover no-repeat` : "#3A3F47",
})

function Meta({ post }: { post: NewsPost }) {
  const { ui, dateLocale } = useUi()
  const date = postDate(post, dateLocale)
  return (
    <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
      <span style={{ color: R }}>{categoryLabel(post, ui.news_default)}</span>
      {date ? <span style={{ color: "#8C919A" }}> · {date}</span> : null}
    </span>
  )
}

export function NewsList({ posts }: { posts: NewsPost[] }): JSX.Element {
  const { ui } = useUi()
  const [filter, setFilter] = useState<"all" | Programme>("all")
  const list = useMemo(
    () => (filter === "all" ? posts : posts.filter((p) => programmesOf(p).includes(filter))),
    [posts, filter],
  )
  const [featured, ...rest] = list

  return (
    <>
      <section style={{ padding: "0 40px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "72px 36px 0", boxSizing: "border-box" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: 14, color: "#5A606B" }}>
            <Link href="/" style={{ color: "#5A606B", textDecoration: "none" }}>{ui.nav_home}</Link> <span aria-hidden="true">/</span> {ui.news_title}
          </nav>
          <h1 className="dce-h1" style={{ margin: "20px 0 0", fontFamily: HEAD, fontWeight: 600, fontSize: 88, lineHeight: 0.95, letterSpacing: "-0.04em" }}>{ui.news_title}</h1>
          <p style={{ margin: "20px 0 0", fontSize: 19, lineHeight: 1.55, color: "#3E434B", maxWidth: 620 }}>
            {ui.news_intro}
          </p>
          <div role="tablist" aria-label="Filter news" style={{ display: "flex", flexWrap: "wrap", gap: 32, marginTop: 48, borderBottom: "1px solid #D8DADE" }}>
            {FILTERS.map((f) => (
              <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)} style={tab(filter === f.id)}>
                {ui[f.key]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {featured ? (
        <section style={{ padding: "0 40px" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 36px 0", boxSizing: "border-box" }}>
            <Link href={postHref(featured)} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px 56px", textDecoration: "none" }}>
              <div style={{ flex: "1.4 1 560px", aspectRatio: "16 / 9", ...image(featured.imageUrl) }} />
              <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: 16 }}>
                <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>{ui.news_featured}</span>
                <Meta post={featured} />
                <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 44, lineHeight: 1.05, letterSpacing: "-0.03em" }}>{featured.title}</span>
                {featured.excerpt ? <span style={{ fontSize: 17, lineHeight: 1.6, color: "#5A606B" }}>{featured.excerpt}</span> : null}
                <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, color: R }}>
                  {ui.news_readStory}
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke={R} strokeWidth="1.6" /></svg>
                </span>
              </div>
            </Link>
          </div>
        </section>
      ) : (
        <section style={{ padding: "0 40px" }}>
          <p style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 36px", boxSizing: "border-box", fontSize: 17, color: "#5A606B" }}>
            {ui.news_none}
          </p>
        </section>
      )}

      <section style={{ padding: "0 40px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "72px 0 128px", boxSizing: "border-box" }}>
          <div style={{ display: "flex", flexWrap: "wrap", rowGap: 64 }}>
            {rest.map((post) => (
              <Link key={post._id} href={postHref(post)} style={{ flex: "0 1 33.333%", minWidth: 300, display: "flex", flexDirection: "column", padding: "0 36px", boxSizing: "border-box", textDecoration: "none" }}>
                <div style={{ aspectRatio: "4 / 3", ...image(post.imageUrl) }} />
                <span style={{ marginTop: 22 }}><Meta post={post} /></span>
                <span style={{ marginTop: 12, fontFamily: HEAD, fontWeight: 600, fontSize: 24, lineHeight: 1.2, letterSpacing: "-0.02em" }}>{post.title}</span>
                {post.excerpt ? <span style={{ marginTop: 10, fontSize: 15, lineHeight: 1.55, color: "#5A606B" }}>{post.excerpt}</span> : null}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
