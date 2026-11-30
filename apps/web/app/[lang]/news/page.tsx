import type { JSX } from "react"
import type { Metadata } from "next"
import { getAllPosts } from "@/lib/sanityClient"
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n"
import { NewsList } from "@/components/dce/news/NewsList"
import type { NewsPost } from "@/components/dce/news/newsUtils"

export const revalidate = 300

export const metadata: Metadata = {
  title: "News — Development Center of Excellence",
  description: "Updates from the Talent Pool, the youth national teams and Goalie Development.",
}

export default async function NewsPage({ params }: { params: Promise<{ lang: string }> }): Promise<JSX.Element> {
  const { lang: l } = await params
  const lang = isLocale(l) ? l : DEFAULT_LOCALE
  const posts = (await getAllPosts(lang)) as NewsPost[]
  return (
    <main data-pagefind-body className="dce-page" style={{ background: "#FFFFFF" }}>
      <NewsList posts={posts} />
    </main>
  )
}
