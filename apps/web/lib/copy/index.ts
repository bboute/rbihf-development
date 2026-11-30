/* Page texts. English defaults and draft NL/FR translations are bundled so
   the site always has text; editors override any of it in Sanity
   (document "copy.<page>", one field per text with nl / fr / en). */
import { sanityClient } from "@/lib/sanityClient"
import type { Locale } from "@/lib/i18n"
import en_calendar from "./en/calendar.json"
import en_categoryGirls from "./en/categoryGirls.json"
import en_categoryU14 from "./en/categoryU14.json"
import en_categoryU15 from "./en/categoryU15.json"
import en_categoryU16 from "./en/categoryU16.json"
import en_contact from "./en/contact.json"
import en_faq from "./en/faq.json"
import en_goalies from "./en/goalies.json"
import en_home from "./en/home.json"
import en_nationalTeams from "./en/nationalTeams.json"
import en_pathway from "./en/pathway.json"
import en_site from "./en/site.json"
import en_talentPool from "./en/talentPool.json"
import en_teamU18Men from "./en/teamU18Men.json"
import en_teamU18Women from "./en/teamU18Women.json"
import en_teamU20Men from "./en/teamU20Men.json"
import nl_calendar from "./nl/calendar.json"
import nl_categoryGirls from "./nl/categoryGirls.json"
import nl_categoryU14 from "./nl/categoryU14.json"
import nl_categoryU15 from "./nl/categoryU15.json"
import nl_categoryU16 from "./nl/categoryU16.json"
import nl_contact from "./nl/contact.json"
import nl_faq from "./nl/faq.json"
import nl_goalies from "./nl/goalies.json"
import nl_home from "./nl/home.json"
import nl_nationalTeams from "./nl/nationalTeams.json"
import nl_pathway from "./nl/pathway.json"
import nl_site from "./nl/site.json"
import nl_talentPool from "./nl/talentPool.json"
import nl_teamU18Men from "./nl/teamU18Men.json"
import nl_teamU18Women from "./nl/teamU18Women.json"
import nl_teamU20Men from "./nl/teamU20Men.json"
import fr_calendar from "./fr/calendar.json"
import fr_categoryGirls from "./fr/categoryGirls.json"
import fr_categoryU14 from "./fr/categoryU14.json"
import fr_categoryU15 from "./fr/categoryU15.json"
import fr_categoryU16 from "./fr/categoryU16.json"
import fr_contact from "./fr/contact.json"
import fr_faq from "./fr/faq.json"
import fr_goalies from "./fr/goalies.json"
import fr_home from "./fr/home.json"
import fr_nationalTeams from "./fr/nationalTeams.json"
import fr_pathway from "./fr/pathway.json"
import fr_site from "./fr/site.json"
import fr_talentPool from "./fr/talentPool.json"
import fr_teamU18Men from "./fr/teamU18Men.json"
import fr_teamU18Women from "./fr/teamU18Women.json"
import fr_teamU20Men from "./fr/teamU20Men.json"

export type Copy = Record<string, string>
export type CopyPage = "calendar" | "categoryGirls" | "categoryU14" | "categoryU15" | "categoryU16" | "contact" | "faq" | "goalies" | "home" | "nationalTeams" | "pathway" | "site" | "talentPool" | "teamU18Men" | "teamU18Women" | "teamU20Men"

type EnFile = { entries: Array<{ key: string; en: string }> }
const toMap = (f: EnFile): Copy => Object.fromEntries(f.entries.map((e) => [e.key, e.en]))

const EN: Record<CopyPage, Copy> = {
  calendar: toMap(en_calendar as EnFile),
  categoryGirls: toMap(en_categoryGirls as EnFile),
  categoryU14: toMap(en_categoryU14 as EnFile),
  categoryU15: toMap(en_categoryU15 as EnFile),
  categoryU16: toMap(en_categoryU16 as EnFile),
  contact: toMap(en_contact as EnFile),
  faq: toMap(en_faq as EnFile),
  goalies: toMap(en_goalies as EnFile),
  home: toMap(en_home as EnFile),
  nationalTeams: toMap(en_nationalTeams as EnFile),
  pathway: toMap(en_pathway as EnFile),
  site: toMap(en_site as EnFile),
  talentPool: toMap(en_talentPool as EnFile),
  teamU18Men: toMap(en_teamU18Men as EnFile),
  teamU18Women: toMap(en_teamU18Women as EnFile),
  teamU20Men: toMap(en_teamU20Men as EnFile),
}
const BUNDLED: Record<"nl" | "fr", Record<CopyPage, Copy>> = {
  nl: {
    calendar: nl_calendar as Copy,
    categoryGirls: nl_categoryGirls as Copy,
    categoryU14: nl_categoryU14 as Copy,
    categoryU15: nl_categoryU15 as Copy,
    categoryU16: nl_categoryU16 as Copy,
    contact: nl_contact as Copy,
    faq: nl_faq as Copy,
    goalies: nl_goalies as Copy,
    home: nl_home as Copy,
    nationalTeams: nl_nationalTeams as Copy,
    pathway: nl_pathway as Copy,
    site: nl_site as Copy,
    talentPool: nl_talentPool as Copy,
    teamU18Men: nl_teamU18Men as Copy,
    teamU18Women: nl_teamU18Women as Copy,
    teamU20Men: nl_teamU20Men as Copy,
  },
  fr: {
    calendar: fr_calendar as Copy,
    categoryGirls: fr_categoryGirls as Copy,
    categoryU14: fr_categoryU14 as Copy,
    categoryU15: fr_categoryU15 as Copy,
    categoryU16: fr_categoryU16 as Copy,
    contact: fr_contact as Copy,
    faq: fr_faq as Copy,
    goalies: fr_goalies as Copy,
    home: fr_home as Copy,
    nationalTeams: fr_nationalTeams as Copy,
    pathway: fr_pathway as Copy,
    site: fr_site as Copy,
    talentPool: fr_talentPool as Copy,
    teamU18Men: fr_teamU18Men as Copy,
    teamU18Women: fr_teamU18Women as Copy,
    teamU20Men: fr_teamU20Men as Copy,
  },
}

type SanityCopy = Record<string, { nl?: string; fr?: string; en?: string } | string | undefined>

async function fromSanity(page: CopyPage): Promise<SanityCopy | null> {
  try {
    return await sanityClient.fetch<SanityCopy | null>(
      `*[_id == $id][0]`,
      { id: `copy.${page}` },
      { next: { revalidate: 300, tags: [`copy.${page}`] } },
    )
  } catch {
    return null
  }
}

/** Texts for one page in one language: Sanity first, then bundled translation, then English. */
export async function getCopy(page: CopyPage, lang: Locale): Promise<Copy> {
  const en = EN[page]
  const bundled = lang === "en" ? {} : BUNDLED[lang][page]
  const cms = await fromSanity(page)
  const out: Copy = {}
  for (const key of Object.keys(en)) {
    const field = cms?.[key]
    const fromCms = field && typeof field === "object" ? field[lang] : undefined
    out[key] = (fromCms && fromCms.trim()) || bundled[key] || en[key] || ""
  }
  return out
}

export const PAGES: CopyPage[] = ["calendar", "categoryGirls", "categoryU14", "categoryU15", "categoryU16", "contact", "faq", "goalies", "home", "nationalTeams", "pathway", "site", "talentPool", "teamU18Men", "teamU18Women", "teamU20Men"]
