"use client"

import { createContext, useContext, type ReactNode } from "react"
import type { Copy } from "@/lib/copy"
import { DATE_LOCALE, DEFAULT_LOCALE, type Locale } from "@/lib/i18n"

type Ui = { ui: Copy; lang: Locale; dateLocale: string }

const UiContext = createContext<Ui>({ ui: {}, lang: DEFAULT_LOCALE, dateLocale: DATE_LOCALE[DEFAULT_LOCALE] })

/** Shares the interface texts and the current language with client components. */
export function UiProvider({ ui, lang, children }: { ui: Copy; lang: Locale; children: ReactNode }) {
  return <UiContext.Provider value={{ ui, lang, dateLocale: DATE_LOCALE[lang] }}>{children}</UiContext.Provider>
}

export const useUi = () => useContext(UiContext)
