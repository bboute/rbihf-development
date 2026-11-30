"use client"

import NextLink from "next/link"
import { useParams } from "next/navigation"
import type { ComponentProps } from "react"
import { DEFAULT_LOCALE, isLocale, localizePath } from "@/lib/i18n"

/** Drop-in for next/link that keeps the visitor in their language. */
export default function LocaleLink({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const params = useParams<{ lang?: string }>()
  const locale = isLocale(params?.lang) ? params.lang : DEFAULT_LOCALE
  const target = typeof href === "string" ? localizePath(href, locale) : href
  return <NextLink href={target} {...rest} />
}
