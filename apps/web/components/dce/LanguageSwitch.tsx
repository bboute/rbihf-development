"use client"

import type { CSSProperties, JSX } from "react"
import NextLink from "next/link"
import { useParams, usePathname } from "next/navigation"
import { DEFAULT_LOCALE, isLocale, LOCALE_COOKIE, LOCALE_NAMES, LOCALES, switchLocalePath } from "@/lib/i18n"

/** NL · FR · EN links to the same page in another language; remembers the choice. */
export function LanguageSwitch({
  variant = "dark",
  style,
}: {
  variant?: "dark" | "menu"
  style?: CSSProperties
}): JSX.Element {
  const pathname = usePathname() ?? "/"
  const params = useParams<{ lang?: string }>()
  const current = isLocale(params?.lang) ? params.lang : DEFAULT_LOCALE
  const remember = (l: string) => {
    document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`
  }
  return (
    <span style={{ display: "flex", gap: variant === "menu" ? 20 : 12, ...style }}>
      {LOCALES.map((l) => {
        const on = l === current
        const s: CSSProperties =
          variant === "menu"
            ? { color: "#FFFFFF", textDecoration: "none", fontWeight: on ? 700 : 400, boxShadow: on ? "inset 0 -2px 0 #C8102E" : undefined }
            : { color: on ? "#FFFFFF" : "#B4B9C1", textDecoration: "none", fontWeight: on ? 600 : 400 }
        return (
          <NextLink key={l} href={switchLocalePath(pathname, l)} hrefLang={l} lang={l} aria-label={LOCALE_NAMES[l]} aria-current={on ? "true" : undefined} onClick={() => remember(l)} style={s}>
            {l.toUpperCase()}
          </NextLink>
        )
      })}
    </span>
  )
}
