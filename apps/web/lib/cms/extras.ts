/* Structured content that sits next to the page texts: the photos and the
   ordered staff list of a page (its "page-<page>" Photos & staff document). */
import { sanityClient } from "@/lib/sanityClient"
import type { Locale } from "@/lib/i18n"
import type { CopyPage } from "@/lib/copy"

export type Photos = Record<string, string | undefined>

export interface StaffCard {
  name: string
  role: string
  label: string
  photo?: string
  contact: boolean
}

export interface PageExtras {
  photos: Photos
  staff: StaffCard[]
  /** The page's contact person, shown in the hero. */
  lead: StaffCard | null
}

export const NO_EXTRAS: PageExtras = { photos: {}, staff: [], lead: null }

const query = `*[_id == $settingsId][0]{
  "photos": {
    "hero": hero.asset->url,
    "feature": feature.asset->url,
    "band": band.asset->url
  },
  "staff": staff[defined(person)]{
    "name": person->name,
    "role": coalesce(person->role[$lang], person->role.en, person->role.nl, ""),
    "photo": person->photo.asset->url,
    "label": coalesce(label[$lang], label.en, label.nl, ""),
    "contact": coalesce(contact, false)
  }
}`

type Raw = {
  photos: Photos | null
  staff: Array<{ name: string | null; role: string; photo?: string; label: string; contact: boolean }> | null
} | null

const sized = (url: string | undefined, w: number) => (url ? `${url}?w=${w}&auto=format&fit=max` : undefined)

export async function getPageExtras(page: CopyPage, lang: Locale): Promise<PageExtras> {
  try {
    const raw = await sanityClient.fetch<Raw>(
      query,
      { settingsId: `page-${page}`, lang },
      { next: { revalidate: 300, tags: [`page-${page}`, "staff"] } },
    )
    const photos: Photos = {}
    for (const [k, v] of Object.entries(raw?.photos ?? {})) photos[k] = sized(v ?? undefined, 2000)
    const staff: StaffCard[] = (raw?.staff ?? [])
      .filter((s) => s.name)
      .map((s) => ({ name: s.name ?? "", role: s.role, photo: sized(s.photo, 800), label: s.label, contact: s.contact }))
    return { photos, staff, lead: staff.find((s) => s.contact) ?? null }
  } catch {
    return NO_EXTRAS
  }
}

export interface FaqItem {
  topic: string
  q: string
  a: string
}

/** Questions from Sanity (faqItem documents), in editor order. Empty until editors add them. */
export async function getFaqItems(lang: Locale): Promise<FaqItem[]> {
  try {
    const items = await sanityClient.fetch<FaqItem[] | null>(
      `*[_type == "faqItem" && defined(topic)] | order(coalesce(order, 99) asc, _createdAt asc){
        topic,
        "q": coalesce(question[$lang], question.en, question.nl, ""),
        "a": coalesce(answer[$lang], answer.en, answer.nl, "")
      }`,
      { lang },
      { next: { revalidate: 300, tags: ["faq"] } },
    )
    return (items ?? []).filter((i) => i.q)
  } catch {
    return []
  }
}
