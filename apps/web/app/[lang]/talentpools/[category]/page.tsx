import type { JSX } from "react"
import { DATE_LOCALE, DEFAULT_LOCALE, isLocale } from "@/lib/i18n"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { filterCalendarEntries, type CalendarEntry } from "@/lib/calendar"
import { getCalendarEntries } from "@/lib/sanityClient"
import { getPageExtras, type PageExtras } from "@/lib/cms/extras"
import { getCopy, type Copy, type CopyPage } from "@/lib/copy"
import { nextEventFrom, type NextEvent } from "@/components/dce/shared/nextEvent"
import { CategoryU14 } from "@/components/dce/talentpool/CategoryU14"
import { CategoryU15 } from "@/components/dce/talentpool/CategoryU15"
import { CategoryU16 } from "@/components/dce/talentpool/CategoryU16"
import { CategoryGirls } from "@/components/dce/talentpool/CategoryGirls"

const COPY_PAGE: Record<string, CopyPage> = { u14: "categoryU14", u15: "categoryU15", u16: "categoryU16", girls: "categoryGirls" }

export const revalidate = 300

type Props = { entries: CalendarEntry[]; next: NextEvent | null; c: Copy; x?: PageExtras }

const CATEGORIES: Record<string, { title: string; description: string; Page: (p: Props) => JSX.Element }> = {
  u14: {
    title: "Talent Pool U14",
    description: "The first Talent Pool year: learning how we work, on and off the ice.",
    Page: CategoryU14,
  },
  u15: {
    title: "Talent Pool U15",
    description: "The second Talent Pool year: more detail on the ice, more responsibility off it.",
    Page: CategoryU15,
  },
  u16: {
    title: "Talent Pool U16",
    description: "The last Talent Pool year and the step towards the national teams.",
    Page: CategoryU16,
  },
  girls: {
    title: "Girls Talent Pool U14–16",
    description: "One combined Talent Pool for girls U14 to U16, with its own days and camps.",
    Page: CategoryGirls,
  },
}

interface CategoryPageProps {
  params: Promise<{ category: string; lang: string }>
}

export function generateStaticParams() {
  return Object.keys(CATEGORIES).map((category) => ({ category }))
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params
  const config = CATEGORIES[category.toLowerCase()]
  if (!config) notFound()
  return { title: `${config.title} — Development Center of Excellence`, description: config.description }
}

export default async function CategoryPage({ params }: CategoryPageProps): Promise<JSX.Element> {
  const { category, lang: l } = await params
  const lang = isLocale(l) ? l : DEFAULT_LOCALE
  const slug = category.toLowerCase()
  const config = CATEGORIES[slug]
  if (!config) notFound()
  const entries = filterCalendarEntries(await getCalendarEntries(lang), slug)
  const { Page } = config
  const c = await getCopy(COPY_PAGE[slug] ?? "site", lang)
  return <Page entries={entries} next={nextEventFrom(entries, DATE_LOCALE[lang])} c={c} x={await getPageExtras(COPY_PAGE[slug] ?? "site", lang)} />
}
