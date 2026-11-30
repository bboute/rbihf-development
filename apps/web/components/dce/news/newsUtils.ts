export interface NewsPost {
  _id: string
  title: string
  slug?: { current?: string } | null
  excerpt?: string | null
  publishedAt?: string | null
  imageUrl?: string | null
  categories?: Array<{ title?: string | null; slug?: { current?: string } | string | null } | null> | null
}

export type Programme = "tp" | "nt" | "gk" | "cl"

const slugOf = (s: { current?: string } | string | null | undefined) =>
  (typeof s === "string" ? s : s?.current ?? "").toLowerCase()

export function programmesOf(post: NewsPost): Programme[] {
  const out = new Set<Programme>()
  for (const c of post.categories ?? []) {
    const s = slugOf(c?.slug)
    if (["u14", "u15", "u16", "girls", "talent-pool"].includes(s)) out.add("tp")
    if (["u18", "u18m", "u18w", "u20", "national-teams"].includes(s)) out.add("nt")
    if (s.startsWith("goalie")) out.add("gk")
    if (s.includes("coach")) out.add("cl")
  }
  return [...out]
}

export const categoryLabel = (post: NewsPost, fallback = "News") => post.categories?.find((c) => c?.title)?.title ?? fallback

export const postDate = (post: NewsPost, loc = "en-BE") =>
  post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(loc, { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Brussels" })
    : ""

export const postHref = (post: NewsPost) => (post.slug?.current ? `/news/${post.slug.current}` : "/news")
