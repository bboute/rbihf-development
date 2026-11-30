export const LOCALES = ["nl", "fr", "en"] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = "nl"
export const LOCALE_COOKIE = "NEXT_LOCALE"

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (LOCALES as readonly string[]).includes(value)

export const LOCALE_NAMES: Record<Locale, string> = { nl: "Nederlands", fr: "Français", en: "English" }

/** Date formatting locale per site language (Belgian variants). */
export const DATE_LOCALE: Record<Locale, string> = { nl: "nl-BE", fr: "fr-BE", en: "en-BE" }

/** Prefix an internal path with a locale, leaving external links, anchors and files alone. */
export function localizePath(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href
  if (/^\/(nl|fr|en)(\/|$|[?#])/.test(href)) return href
  if (href.startsWith("/_next") || href.startsWith("/api") || href.startsWith("/feed/")) return href
  return href === "/" ? `/${locale}` : `/${locale}${href}`
}

/** Same page in another language. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const rest = pathname.replace(/^\/(nl|fr|en)(?=\/|$)/, "")
  return `/${to}${rest || ""}`
}

/** Pick the best language from an Accept-Language header. */
export function negotiateLocale(acceptLanguage: string | null | undefined): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE
  const ranked = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag = "", q] = part.trim().split(";q=")
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 }
    })
    .sort((a, b) => b.q - a.q)
  return ranked.find((r) => isLocale(r.lang))?.lang as Locale | undefined ?? DEFAULT_LOCALE
}
