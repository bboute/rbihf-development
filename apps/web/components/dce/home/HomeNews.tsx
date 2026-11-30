import type { JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import type { Copy } from "@/lib/copy"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"

export interface HomePost {
  _id: string
  title: string
  slug?: { current?: string } | null
  excerpt?: string | null
  publishedAt?: string | null
  imageUrl?: string | null
  categories?: Array<{ title?: string | null } | null> | null
}

function meta(post: HomePost, ui: Copy, loc: string) {
  const category = post.categories?.find((c) => c?.title)?.title ?? ui.news_default
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(loc, { day: "numeric", month: "short", year: "numeric" })
    : ""
  return (
    <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
      <span style={{ color: "#C8102E" }}>{category}</span>
      {date ? <span style={{ color: "#8C919A" }}> · {date}</span> : null}
    </span>
  )
}

const href = (post: HomePost) => (post.slug?.current ? `/news/${post.slug.current}` : "/news")

export function HomeNews({ posts, ui, loc }: { posts: HomePost[]; ui: Copy; loc: string }): JSX.Element | null {
  const [lead, ...rest] = posts
  if (!lead) return null

  return (
    <section style={{ padding: "0 40px" }}>
      <div className="dce-reveal" style={{ maxWidth: 1280, margin: "0 auto", padding: "120px 36px 128px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 24, marginBottom: 40 }}>
          <h2 className="dce-h2" style={{ margin: "0 auto 0 0", fontFamily: HEAD, fontWeight: 600, fontSize: 56, letterSpacing: "-0.035em", lineHeight: 1 }}>{ui.news_title}</h2>
          <Link href="/news" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>
            {ui.news_all}
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg>
          </Link>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 48 }}>
          <Link href={href(lead)} style={{ flex: "1.3 1 520px", display: "flex", flexDirection: "column", textDecoration: "none" }}>
            <div
              style={{
                aspectRatio: "16 / 9",
                background: lead.imageUrl ? `#3A3F47 url(${lead.imageUrl}) center / cover no-repeat` : "#3A3F47",
              }}
            />
            <span style={{ marginTop: 24 }}>{meta(lead, ui, loc)}</span>
            <span style={{ marginTop: 12, fontFamily: HEAD, fontWeight: 600, fontSize: 34, lineHeight: 1.1, letterSpacing: "-0.025em" }}>{lead.title}</span>
            {lead.excerpt ? <span style={{ marginTop: 12, fontSize: 16, lineHeight: 1.55, color: "#5A606B" }}>{lead.excerpt}</span> : null}
          </Link>
          <div style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", borderTop: "1px solid #D8DADE" }}>
            {rest.slice(0, 3).map((post) => (
              <Link key={post._id} href={href(post)} style={{ display: "flex", flexDirection: "column", gap: 8, padding: "24px 0", borderBottom: "1px solid #D8DADE", textDecoration: "none" }}>
                {meta(post, ui, loc)}
                <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 22, lineHeight: 1.2, letterSpacing: "-0.015em" }}>{post.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
