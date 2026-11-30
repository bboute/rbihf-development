import type { Copy } from "@/lib/copy"
import { StarMark } from "./StarMark"
import Link from "@/components/dce/LocaleLink"
/** Site footer, ported 1:1 from the A+ Belgian red design. */
export function SiteFooter({ c }: { c: Copy }) {
  return (
    <div className="dce">
<footer style={{ background: "#16181C", color: "#FFFFFF", padding: "0 40px" }}><div style={{ maxWidth: "1280px", margin: "0 auto", padding: "96px 36px 32px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "88px" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "48px" }}>
<Link href="/" aria-label="Development Center of Excellence, home" style={{ flex: "2 1 420px", display: "flex", flexDirection: "column", gap: "20px", color: "#FFFFFF", textDecoration: "none" }}><StarMark size={72} tone="dark" /><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.f001}</span></Link>
<div style={{ flex: "1 1 160px", display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>{c.f002}</span><Link href="/talent-pool" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px" }}>{c.f003}</Link><Link href="/national-teams" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px" }}>{c.f004}</Link><Link href="/goalies" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px" }}>{c.f005}</Link><Link href="/talent-pool#club-coaches" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px" }}>{c.f006}</Link></div><div style={{ flex: "1 1 160px", display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>{c.f007}</span><Link href="/calendar" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px" }}>{c.f008}</Link><Link href="/news" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px" }}>{c.f009}</Link><Link href="/faq" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px" }}>{c.f010}</Link><Link href="/contact" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px" }}>{c.f011}</Link></div><div style={{ flex: "1 1 160px", display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>{c.f012}</span><a href="#" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px" }}>{c.f013}</a><a href="#" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px" }}>{c.f014}</a><a href="#" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px" }}>{c.f015}</a></div>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px 32px", paddingTop: "24px", borderTop: "1px solid #2E3137", fontSize: "13px", color: "#8C919A" }}><span style={{ marginRight: "auto" }}>{c.f016}</span><a href="https://www.rbihf.be" target="_blank" rel="noreferrer" style={{ color: "#8C919A", textDecoration: "none" }}>{c.f017}</a><a href="#" style={{ color: "#8C919A", textDecoration: "none" }}>{c.f018}</a><span>© {new Date().getFullYear()} RBIHF</span></div>
</div></footer>

    </div>
  )
}
