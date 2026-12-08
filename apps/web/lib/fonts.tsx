import type { JSX } from "react"

/* Fonts load in the visitor's browser from Google Fonts. next/font/google
   downloaded them during the build instead, and Netlify builds kept failing
   whenever that download hiccuped. The families and CSS variables
   (--font-sans, --font-heading, --font-mono) are unchanged. */

const HREF =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@400;500;600&family=Geist+Mono&display=swap"

export const FONT_CLASS = "dce-fonts"

export function FontLinks(): JSX.Element {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href={HREF} />
    </>
  )
}
