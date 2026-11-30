import type { JSX } from "react"
import { getCopy } from "@/lib/copy"
import { getPageExtras } from "@/lib/cms/extras"
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n"
import type { Metadata } from "next"
import Link from "@/components/dce/LocaleLink"
import { ContactForm } from "@/components/dce/contact/ContactForm"

export const metadata: Metadata = {
  title: "Contact — Development Center of Excellence",
  description: "One address for every question. Pick a topic and your message goes straight to the right person.",
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }): Promise<JSX.Element> {
  const { lang: l } = await params
  const lang = isLocale(l) ? l : DEFAULT_LOCALE
  const c = await getCopy("contact", lang)
  const [tp, nt, gk] = await Promise.all(
    (["talentPool", "nationalTeams", "goalies"] as const).map((p) => getPageExtras(p, lang).then((x) => x.lead ?? undefined)),
  )
  return (
    <main data-pagefind-body className="dce-page" style={{ background: "#FFFFFF" }}>
<section style={{ position: "relative", background: "#16181C", color: "#FFFFFF", overflow: "hidden" }}>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="ctDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="ctFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="ctMask"><rect width="100%" height="100%" fill="url(#ctFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#ctDots)" opacity="0.28" mask="url(#ctMask)" />
</svg>
<div style={{ position: "relative", padding: "0 40px" }}>
<div className="dce-hero-in" style={{ maxWidth: "1280px", margin: "0 auto", padding: "88px 0 184px", display: "flex", flexWrap: "wrap", alignItems: "flex-end" }}>
<div style={{ flex: "2 1 600px", padding: "0 36px", display: "flex", flexDirection: "column", gap: "22px", boxSizing: "border-box" }}>
<nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#C9CCD1" }}><Link href="/" style={{ color: "#C9CCD1", textDecoration: "none" }}>{c.p001}</Link> <span aria-hidden="true">/</span> <span style={{ color: "#FFFFFF" }}>{c.p002}</span></nav>
<h1 className="dce-h1" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "88px", lineHeight: "0.95", letterSpacing: "-0.04em" }}>{c.p003}</h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#E2E4E8", maxWidth: "560px" }}>{c.p004}</p>
</div>

</div>
</div>
</section>

<ContactForm c={c} people={{ tp, nt, gk }} />
<div style={{ height: 120 }} />
    </main>
  )
}
