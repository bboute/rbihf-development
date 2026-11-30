"use client"

import type { JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { DceLogo } from "./DceLogo"
import { LanguageSwitch } from "./LanguageSwitch"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"
const R = "#C8102E"

const NAV = [
  { label: "Talent Pool", href: "/talent-pool" },
  { label: "National Teams", href: "/national-teams" },
  { label: "Goalies", href: "/goalies" },
  { label: "Calendar", href: "/calendar" },
  { label: "News", href: "/news" },
]
const MORE = [
  { label: "For club coaches", href: "/talent-pool#club-coaches" },
  { label: "The pathway", href: "/pathway" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
]

const chevron = (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
)
const searchIcon = (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M13 13l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
)

/** Phone header and full-screen menu, from the mobile design. Shown below 900 px. */
export function MobileHeader(): JSX.Element {
  const pathname = usePathname() ?? "/"
  const bare = pathname.replace(/^\/(nl|fr|en)(?=\/|$)/, "") || "/"
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <div className="dce dce-mobile-header">
      <div style={{ height: 64, display: "flex", alignItems: "center", padding: "0 8px 0 20px", background: "#FFFFFF", borderBottom: "1px solid #E5E6E9" }}>
        <Link href="/" aria-label="Development Center of Excellence, home" style={{ marginRight: "auto", display: "flex" }}>
          <DceLogo />
        </Link>
        <Link href="/search" aria-label="Search the site" style={{ width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", color: "#16181C" }}>
          {searchIcon}
        </Link>
        <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} style={{ width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", background: "none", border: 0, cursor: "pointer", color: "#16181C" }}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22"><path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" /></svg>
        </button>
      </div>

      {open ? (
        <div role="dialog" aria-modal="true" aria-label="Menu" style={{ position: "fixed", inset: 0, zIndex: 100, overflowY: "auto", background: "#16181C", color: "#FFFFFF", display: "flex", flexDirection: "column" }}>
          <div style={{ height: 64, flex: "none", display: "flex", alignItems: "center", padding: "0 8px 0 20px", borderBottom: "1px solid #2E3137" }}>
            <span style={{ marginRight: "auto", display: "flex", filter: "invert(1) hue-rotate(180deg)" }}>
              <DceLogo />
            </span>
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} style={{ width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", background: "none", border: 0, cursor: "pointer", color: "#FFFFFF" }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22"><path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="2" /></svg>
            </button>
          </div>
          <Link href="/search" style={{ margin: "20px 20px 8px", minHeight: 52, display: "flex", alignItems: "center", gap: 12, padding: "0 16px", border: "1px solid #3A3D43", color: "#8C919A", textDecoration: "none", fontSize: 16 }}>
            {searchIcon}
            Search the site
          </Link>
          <nav aria-label="Main" style={{ display: "flex", flexDirection: "column", padding: "8px 20px" }}>
            {NAV.map((item) => {
              const active = bare === item.href || bare.startsWith(`${item.href}/`)
              return (
                <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: "1px solid #2E3137", fontFamily: HEAD, fontWeight: 600, fontSize: 30, letterSpacing: "-0.025em", color: active ? R : "#FFFFFF", textDecoration: "none" }}>
                  {item.label}
                  {chevron}
                </Link>
              )
            })}
          </nav>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, padding: "24px 20px", fontSize: 16 }}>
            {MORE.map((item) => (
              <Link key={item.href} href={item.href} style={{ color: "#C9CCD1", textDecoration: "none" }}>
                {item.label}
              </Link>
            ))}
          </div>
          <div style={{ marginTop: "auto", padding: 20, borderTop: "1px solid #2E3137", display: "flex", alignItems: "center", gap: 20, fontSize: 15 }}>
            <span style={{ color: "#8C919A" }}>Language</span>
            <LanguageSwitch variant="menu" />
            <a href="https://www.rbihf.be" target="_blank" rel="noreferrer" style={{ marginLeft: "auto", color: "#8C919A", fontSize: 13, textDecoration: "none" }}>
              rbihf.be ↗
            </a>
          </div>
        </div>
      ) : null}
    </div>
  )
}
