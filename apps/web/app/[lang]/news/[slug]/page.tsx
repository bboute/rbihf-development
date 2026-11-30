import type { JSX } from "react"
import type { Metadata } from "next"
import Link from "@/components/dce/LocaleLink"
import { notFound, redirect } from "next/navigation"
import { getAllPosts, getPostBySlug, type PostTranslation } from "@/lib/sanityClient"
import { ArticleBody } from "@/components/dce/news/ArticleBody"
import { getCopy } from "@/lib/copy"
import { fmt } from "@/lib/copy/format"
import { DATE_LOCALE, DEFAULT_LOCALE, isLocale } from "@/lib/i18n"
import { categoryLabel, postDate, postHref, type NewsPost } from "@/components/dce/news/newsUtils"

export const revalidate = 300

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"
const R = "#C8102E"

interface PageProps {
  params: Promise<{ slug: string; lang: string }>
}

type Post = NewsPost & { body?: unknown; language?: string; translations?: PostTranslation[] | null }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, lang } = await params
  const post = (await getPostBySlug(slug, lang)) as Post | null
  if (!post) return {}
  return { title: `${post.title} — Development Center of Excellence`, description: post.excerpt ?? undefined }
}

function readingTime(body: unknown, template?: string): string {
  if (!Array.isArray(body)) return ""
  const words = JSON.stringify(body).split(/\s+/).length
  return fmt(template ?? "{n} min read", { n: Math.max(1, Math.round(words / 220)) })
}

export default async function NewsArticlePage({ params }: PageProps): Promise<JSX.Element> {
  const { slug, lang: l } = await params
  const lang = isLocale(l) ? l : DEFAULT_LOCALE
  const loc = DATE_LOCALE[lang]
  const [post, all, ui] = await Promise.all([getPostBySlug(slug, lang) as Promise<Post | null>, getAllPosts(lang) as Promise<NewsPost[]>, getCopy("ui", lang)])
  if (!post) notFound()
  // Switching language keeps the slug; send the visitor to the translated article when there is one.
  const translated = post.language !== lang ? post.translations?.find((t) => t.language === lang && t.slug) : undefined
  if (translated && translated.slug !== slug) redirect(`/${lang}/news/${translated.slug}`)

  const more = all.filter((p) => p._id !== post._id).slice(0, 3)
  const label = categoryLabel(post, ui.news_default)
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Brussels" })
    : ""
  const meta = [date, readingTime(post.body, ui.news_minRead)].filter(Boolean).join(" · ")

  return (
    <main data-pagefind-body className="dce-page" style={{ background: "#FFFFFF" }}>
      <article>
        <header style={{ padding: "0 40px" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "72px 36px 48px", boxSizing: "border-box" }}>
            <nav aria-label="Breadcrumb" style={{ fontSize: 14, color: "#5A606B" }}>
              <Link href="/" style={{ color: "#5A606B", textDecoration: "none" }}>{ui.nav_home}</Link> <span aria-hidden="true">/</span>{" "}
              <Link href="/news" style={{ color: "#5A606B", textDecoration: "none" }}>{ui.news_title}</Link> <span aria-hidden="true">/</span>{" "}
              <span style={{ color: "#16181C" }}>{label}</span>
            </nav>
            <div className="dce-hero-in" style={{ maxWidth: 900, marginTop: 36, display: "flex", flexDirection: "column", gap: 22 }}>
              <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>
                <span style={{ color: R }}>{label}</span>
                {meta ? ` · ${meta}` : null}
              </span>
              <h1 className="dce-h1" style={{ margin: 0, fontFamily: HEAD, fontWeight: 600, fontSize: 72, lineHeight: 1, letterSpacing: "-0.04em" }}>{post.title}</h1>
              {post.excerpt ? <p style={{ margin: 0, fontSize: 22, lineHeight: 1.5, color: "#3E434B", maxWidth: 760 }}>{post.excerpt}</p> : null}
            </div>
          </div>
        </header>

        {post.imageUrl ? (
          <figure style={{ margin: 0, padding: "0 40px" }}>
            <div style={{ maxWidth: 1280, margin: "0 auto" }}>
              <div style={{ aspectRatio: "1280 / 600", background: `#3A3F47 url(${post.imageUrl}) center / cover no-repeat` }} />
            </div>
          </figure>
        ) : null}

        <div style={{ padding: "0 40px" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 36px 0", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "48px 80px", alignItems: "flex-start" }}>
            <aside style={{ flex: "0 0 200px", position: "sticky", top: 32, display: "flex", flexDirection: "column", gap: 14, fontSize: 14 }}>
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>{ui.news_share}</span>
              <a href={`https://wa.me/?text=${encodeURIComponent(post.title)}%20https%3A%2F%2Fdevelopment.rbihf.be${encodeURIComponent(postHref(post))}`} target="_blank" rel="noreferrer" style={{ fontWeight: 600, textDecoration: "none" }}>WhatsApp</a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fdevelopment.rbihf.be${encodeURIComponent(postHref(post))}`} target="_blank" rel="noreferrer" style={{ fontWeight: 600, textDecoration: "none" }}>Facebook</a>
              <a href={`mailto:?subject=${encodeURIComponent(post.title)}&body=https%3A%2F%2Fdevelopment.rbihf.be${encodeURIComponent(postHref(post))}`} style={{ fontWeight: 600, textDecoration: "none" }}>Email</a>
            </aside>
            <div style={{ flex: "1 1 640px", maxWidth: 720 }}>
              <ArticleBody value={post.body} />
            </div>
          </div>
        </div>
      </article>

      {more.length ? (
        <section style={{ padding: "0 40px" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "120px 0 128px", boxSizing: "border-box" }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 24, margin: "0 36px 40px" }}>
              <h2 className="dce-h2" style={{ margin: "0 auto 0 0", fontFamily: HEAD, fontWeight: 600, fontSize: 44, letterSpacing: "-0.03em", lineHeight: 1 }}>{ui.news_more}</h2>
              <Link href="/news" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>{ui.news_all}</Link>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", rowGap: 64 }}>
              {more.map((p) => (
                <Link key={p._id} href={postHref(p)} style={{ flex: "0 1 33.333%", minWidth: 300, display: "flex", flexDirection: "column", padding: "0 36px", boxSizing: "border-box", textDecoration: "none" }}>
                  <div style={{ aspectRatio: "4 / 3", background: p.imageUrl ? `#3A3F47 url(${p.imageUrl}) center / cover no-repeat` : "#3A3F47" }} />
                  <span style={{ marginTop: 22, fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    <span style={{ color: R }}>{categoryLabel(p, ui.news_default)}</span>
                    <span style={{ color: "#8C919A" }}> · {postDate(p, loc)}</span>
                  </span>
                  <span style={{ marginTop: 12, fontFamily: HEAD, fontWeight: 600, fontSize: 24, lineHeight: 1.2, letterSpacing: "-0.02em" }}>{p.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  )
}
