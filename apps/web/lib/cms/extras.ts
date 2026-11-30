/* Structured content that sits next to the page texts: photos (fields on the
   "copy-<page>" document) and staff (staffMember documents linked to pages). */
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

const query = `{
  "photos": *[_id == $copyId][0]{
    "hero": photo_hero.asset->url,
    "feature": photo_feature.asset->url,
    "band": photo_band.asset->url
  },
  "staff": *[_type == "staffMember" && $page in pages[].page] | order(coalesce(order, 99) asc, name asc){
    name,
    "role": coalesce(role[$lang], role.en, role.nl, ""),
    "photo": photo.asset->url,
    "slot": pages[page == $page][0]{
      "label": coalesce(label[$lang], label.en, label.nl, ""),
      "contact": coalesce(contact, false)
    }
  }
}`

type Raw = {
  photos: Photos | null
  staff: Array<{ name: string; role: string; photo?: string; slot?: { label: string; contact: boolean } }> | null
}

const sized = (url: string | undefined, w: number) => (url ? `${url}?w=${w}&auto=format&fit=max` : undefined)

export async function getPageExtras(page: CopyPage, lang: Locale): Promise<PageExtras> {
  try {
    const raw = await sanityClient.fetch<Raw>(
      query,
      { copyId: `copy-${page}`, page, lang },
      { next: { revalidate: 300, tags: [`copy-${page}`, "staff"] } },
    )
    const photos: Photos = {}
    for (const [k, v] of Object.entries(raw?.photos ?? {})) photos[k] = sized(v ?? undefined, 2000)
    const staff: StaffCard[] = (raw?.staff ?? []).map((s) => ({
      name: s.name,
      role: s.role,
      photo: sized(s.photo, 800),
      label: s.slot?.label ?? "",
      contact: Boolean(s.slot?.contact),
    }))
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
