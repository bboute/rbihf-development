/* Page texts. English defaults and draft NL/FR translations are bundled so
   the site always has text; editors override any of it in Sanity
   (document "copy-<page>", one field per text with nl / fr / en). */
import { sanityClient } from "@/lib/sanityClient"
import type { Locale } from "@/lib/i18n"
import { EN, BUNDLED, type CopyPage } from "./pages.generated"

export type { CopyPage }
export type Copy = Record<string, string>

type SanityCopy = Record<string, { nl?: string; fr?: string; en?: string } | string | undefined>

async function fromSanity(page: CopyPage): Promise<SanityCopy | null> {
  try {
    return await sanityClient.fetch<SanityCopy | null>(
      `*[_id == $id][0]`,
      { id: `copy-${page}` },
      { next: { revalidate: 300, tags: [`copy-${page}`] } },
    )
  } catch {
    return null
  }
}

/** Texts for one page in one language: Sanity first, then bundled translation, then English. */
export async function getCopy(page: CopyPage, lang: Locale): Promise<Copy> {
  const en = EN[page]
  const bundled: Copy = lang === "en" ? {} : BUNDLED[lang][page]
  const cms = await fromSanity(page)
  const out: Copy = {}
  for (const key of Object.keys(en)) {
    const field = cms?.[key]
    const fromCms = field && typeof field === "object" ? field[lang] : undefined
    out[key] = (fromCms && fromCms.trim()) || bundled[key] || en[key] || ""
  }
  return out
}

export { PAGES } from "./pages.generated"
