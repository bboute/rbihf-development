/* Page texts. English defaults and draft NL/FR translations are bundled so
   the site always has text; editors override any of it in Sanity
   (one "pageText" document per text, with nl / fr / en). */
import { sanityClient } from "@/lib/sanityClient"
import type { Locale } from "@/lib/i18n"
import { EN, BUNDLED, type CopyPage } from "./pages.generated"

export type { CopyPage }
export type Copy = Record<string, string>

type SanityText = { key: string; nl?: string | null; fr?: string | null; en?: string | null }

async function fromSanity(page: CopyPage): Promise<Map<string, SanityText>> {
  try {
    const rows = await sanityClient.fetch<SanityText[] | null>(
      `*[_type == "pageText" && page == $page]{ key, "nl": text.nl, "fr": text.fr, "en": text.en }`,
      { page },
      { next: { revalidate: 300, tags: [`copy-${page}`] } },
    )
    return new Map((rows ?? []).map((r) => [r.key, r]))
  } catch {
    return new Map()
  }
}

/** Texts for one page in one language: Sanity first, then bundled translation, then English. */
export async function getCopy(page: CopyPage, lang: Locale): Promise<Copy> {
  const en = EN[page]
  const bundled: Copy = lang === "en" ? {} : BUNDLED[lang][page]
  const cms = await fromSanity(page)
  const out: Copy = {}
  for (const key of Object.keys(en)) {
    const fromCms = cms.get(key)?.[lang]
    out[key] = (fromCms && fromCms.trim()) || bundled[key] || en[key] || ""
  }
  return out
}

export { PAGES } from "./pages.generated"
