import type { JSX } from "react"
import type { Metadata } from "next"
import { SiteSearch } from "@/components/dce/search/SiteSearch"

export const metadata: Metadata = {
  title: "Search — Development Center of Excellence",
  robots: { index: false },
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }): Promise<JSX.Element> {
  const { q } = await searchParams
  return (
    <main className="dce-page">
      <SiteSearch initialQuery={q ?? ""} />
    </main>
  )
}
