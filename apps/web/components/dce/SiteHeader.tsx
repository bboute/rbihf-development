"use client"

import Link from "@/components/dce/LocaleLink"
import { useParams, usePathname, useRouter } from "next/navigation"
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n"
import { useEffect } from "react"
import { MobileHeader } from "./MobileHeader"
import { useUi } from "./UiProvider"
import { LanguageSwitch } from "./LanguageSwitch"

const NAV = [
  { key: "nav_talentPool", href: "/talent-pool" },
  { key: "nav_nationalTeams", href: "/national-teams" },
  { key: "nav_goalies", href: "/goalies" },
  { key: "nav_calendar", href: "/calendar" },
  { key: "nav_news", href: "/news" },
]

/** Top bar and main header, ported 1:1 from the A+ Belgian red design. */
export function SiteHeader() {
  const pathname = usePathname() ?? "/"
  const { ui } = useUi()
  const router = useRouter()
  const params = useParams<{ lang?: string }>()
  const lang = isLocale(params?.lang) ? params.lang : DEFAULT_LOCALE
  const bare = pathname.replace(/^\/(nl|fr|en)(?=\/|$)/, "") || "/"

  // "/" opens search from anywhere, unless the visitor is typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null
      const typing = el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault()
        router.push(`/${lang}/search`)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [router, lang])
  return (
    <>
    <MobileHeader />
    <div className="dce dce-site-header">
<div style={{ background: "#16181C" }}>
<div style={{ maxWidth: "1360px", margin: "0 auto", padding: "0 40px", height: "40px", display: "flex", alignItems: "center", gap: "24px", fontSize: "12px", color: "#B4B9C1" }}>
<a href="https://www.rbihf.be" target="_blank" rel="noreferrer" style={{ marginRight: "auto", color: "#B4B9C1", textDecoration: "none" }}>{ui.nav_partOf}</a>
<Link href="/talent-pool#club-coaches" style={{ color: "#B4B9C1", textDecoration: "none" }}>{ui.nav_clubCoaches}</Link>
<Link href="/faq" style={{ color: "#B4B9C1", textDecoration: "none" }}>{ui.nav_faq}</Link>
<Link href="/contact" style={{ color: "#B4B9C1", textDecoration: "none" }}>{ui.nav_contact}</Link>
<LanguageSwitch style={{ paddingLeft: 20, borderLeft: "1px solid #3A3D43" }} />
</div>
</div>


<header style={{ borderBottom: "1px solid #E5E6E9" }}>
<div style={{ maxWidth: "1360px", margin: "0 auto", padding: "0 40px", minHeight: "84px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 40px" }}>
<Link href="/" aria-label="RBIHF Development Center of Excellence, home" style={{ textDecoration: "none", marginRight: "auto" }}><span style={{ display: "flex", alignItems: "center", gap: "13px" }}><svg aria-hidden="true" width="83" height="31" viewBox="0 0 83 31" style={{ display: "block" }}><defs><mask id="m15" maskUnits="userSpaceOnUse" x="-50" y="-48.9015625" width="181.290625" height="129.1015625"><rect x="-50" y="-48.9015625" width="181.290625" height="129.1015625" fill="#fff" /><polygon points="54.54,37.48 58.82,37.48 82.03,-6.18 77.75,-6.18" fill="#000" /></mask><clipPath id="m15c"><path d="M12.9296875 30.2C21.89453125 30.2 27.65625 24.496875 27.65625 15.66875C27.65625 6.821093749999999 21.796875 1.0984374999999993 12.8125 1.0984374999999993H1.5625V30.2ZM9.6875 23.48125V7.817187499999999H12.3046875C17.20703125 7.817187499999999 19.453125 10.33671875 19.453125 15.66875C19.453125 20.96171875 17.28515625 23.48125 12.5390625 23.48125ZM42.559375 30.66875C50.00078125 30.66875 55.2546875 26.1375 56.075 19.2625H47.89140625C47.38359375 21.996875 45.50859375 23.6375 42.715625 23.6375C38.75078125 23.6375 36.621875 20.746875 36.621875 15.66875C36.621875 10.57109375 38.7703125 7.660937499999999 42.715625 7.660937499999999C45.50859375 7.660937499999999 47.403125 9.32109375 47.89140625 12.075H56.075C55.27421875 5.199999999999999 50.00078125 0.6296874999999993 42.559375 0.6296874999999993C34.61015625 0.6296874999999993 28.41875 5.942187499999999 28.41875 15.66875C28.41875 25.3171875 34.61015625 30.66875 42.559375 30.66875ZM57.5796875 30.2H80.11875V23.325H65.7046875V18.9890625H79.00546875V12.3484375H65.7046875V7.973437499999999H80.11875V1.0984374999999993H57.5796875Z" /></clipPath></defs><path d="M12.9296875 30.2C21.89453125 30.2 27.65625 24.496875 27.65625 15.66875C27.65625 6.821093749999999 21.796875 1.0984374999999993 12.8125 1.0984374999999993H1.5625V30.2ZM9.6875 23.48125V7.817187499999999H12.3046875C17.20703125 7.817187499999999 19.453125 10.33671875 19.453125 15.66875C19.453125 20.96171875 17.28515625 23.48125 12.5390625 23.48125ZM42.559375 30.66875C50.00078125 30.66875 55.2546875 26.1375 56.075 19.2625H47.89140625C47.38359375 21.996875 45.50859375 23.6375 42.715625 23.6375C38.75078125 23.6375 36.621875 20.746875 36.621875 15.66875C36.621875 10.57109375 38.7703125 7.660937499999999 42.715625 7.660937499999999C45.50859375 7.660937499999999 47.403125 9.32109375 47.89140625 12.075H56.075C55.27421875 5.199999999999999 50.00078125 0.6296874999999993 42.559375 0.6296874999999993C34.61015625 0.6296874999999993 28.41875 5.942187499999999 28.41875 15.66875C28.41875 25.3171875 34.61015625 30.66875 42.559375 30.66875ZM57.5796875 30.2H80.11875V23.325H65.7046875V18.9890625H79.00546875V12.3484375H65.7046875V7.973437499999999H80.11875V1.0984374999999993H57.5796875Z" fill="#16181C" mask="url(#m15)" /><g clipPath="url(#m15c)"><polygon points="54.54,37.48 56.34,37.48 79.55,-6.18 77.75,-6.18" fill="#C8102E" /></g></svg><span aria-hidden="true" style={{ width: "1px", alignSelf: "stretch", background: "#5A606B", opacity: 0.5 }}></span><span style={{ display: "flex", flexDirection: "column", lineHeight: "1.1" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "15px", letterSpacing: "-0.01em", color: "#16181C" }}>{ui.brand_line1}</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 400, fontSize: "15px", letterSpacing: "-0.01em", color: "#5A606B" }}>{ui.brand_line2}</span></span></span></Link>
<nav aria-label="Main" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "36px", fontSize: "15px", fontWeight: 500 }}>
{NAV.map((item) => { const active = bare === item.href || bare.startsWith(`${item.href}/`); return (<Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} style={{ textDecoration: "none", color: active ? "#C8102E" : undefined }}>{ui[item.key]}</Link>) })}
</nav>
<Link href="/search" aria-label={ui.nav_searchSite} style={{ marginLeft: "8px", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "40px", padding: "0 14px", border: "1px solid #D8DADE", borderRadius: "2px", fontSize: "15px", fontWeight: 500, color: "#16181C", textDecoration: "none" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M13 13l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg><span>{ui.nav_search}</span><kbd style={{ marginLeft: "6px", padding: "1px 6px", border: "1px solid #D8DADE", borderRadius: "3px", font: "inherit", fontSize: "12px", color: "#5A606B" }}>/</kbd></Link>
</div>
</header>


    </div>
    </>
  )
}
