import type { JSX } from "react"
import { getCopy } from "@/lib/copy"
import { getFaqItems } from "@/lib/cms/extras"
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n"
import type { Metadata } from "next"
import Link from "@/components/dce/LocaleLink"
import { FaqTopics } from "@/components/dce/faq/FaqTopics"

export const metadata: Metadata = {
  title: "Questions — Development Center of Excellence",
  description: "The questions parents, players and club coaches ask us most.",
}

export default async function FaqPage({ params }: { params: Promise<{ lang: string }> }): Promise<JSX.Element> {
  const { lang: l } = await params
  const lang = isLocale(l) ? l : DEFAULT_LOCALE
  const c = await getCopy("faq", lang)
  return (
    <main data-pagefind-body className="dce-page" style={{ background: "#FFFFFF" }}>
<section style={{ position: "relative", background: "#16181C", color: "#FFFFFF", overflow: "hidden" }}>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="fqDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="fqFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="fqMask"><rect width="100%" height="100%" fill="url(#fqFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#fqDots)" opacity="0.28" mask="url(#fqMask)" />
</svg>
<div style={{ position: "relative", padding: "0 40px" }}>
<div className="dce-hero-in" style={{ maxWidth: "1280px", margin: "0 auto", padding: "80px 0 88px", display: "flex", flexWrap: "wrap", alignItems: "flex-end" }}>
<div style={{ flex: "2 1 600px", padding: "0 36px", display: "flex", flexDirection: "column", gap: "22px", boxSizing: "border-box" }}>
<nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#C9CCD1" }}><Link href="/" style={{ color: "#C9CCD1", textDecoration: "none" }}>{c.p001}</Link> <span aria-hidden="true">/</span> <span style={{ color: "#FFFFFF" }}>{c.p002}</span></nav>
<h1 className="dce-h1" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "88px", lineHeight: "0.95", letterSpacing: "-0.04em" }}>{c.p003}</h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#E2E4E8", maxWidth: "560px" }}>{c.p004}</p>
</div>
<div style={{ flex: "1 1 300px", padding: "4px 36px", borderLeft: "1px solid rgba(255,255,255,0.25)", display: "flex", flexDirection: "column", gap: "10px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}>{c.p005}</span>
<Link href="/contact" style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "26px", color: "#FFFFFF", textDecoration: "none" }}>{c.p006}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</div>
</section>

<FaqTopics c={c} items={await getFaqItems(lang)} />
<section style={{ background: "#F6F4F3", padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "72px 36px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "24px 48px" }}>
<div style={{ flex: "1 1 480px", display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.025em" }}>{c.p007}</span><span style={{ fontSize: "16px", color: "#3E434B" }}>{c.p008}</span></div>
<Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "52px", padding: "0 26px", background: "#16181C", color: "#FFFFFF", textDecoration: "none", fontSize: "16px", fontWeight: 600 }}>{c.p009}</Link>
</div>
</section>

    </main>
  )
}
