#!/usr/bin/env node
// Builds apps/web/lib/copy/manifest.json from the English page texts.
// The Sanity studio reads it to generate one "Page texts" document per page.
// Run after keys change:  node scripts/sync-copy-manifest.mjs
import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const dir = "apps/web/lib/copy/en"
const TITLES = {
  site: "Site (header & footer)", ui: "Interface (buttons, filters, forms)", home: "Home",
  talentPool: "Talent Pool", categoryU14: "Talent Pool U14", categoryU15: "Talent Pool U15",
  categoryU16: "Talent Pool U16", categoryGirls: "Girls Talent Pool", nationalTeams: "National Teams",
  teamU18Men: "U18 Men", teamU18Women: "U18 Women", teamU20Men: "U20 Men", goalies: "Goalie Development",
  pathway: "Pathway", calendar: "Calendar", faq: "FAQ", contact: "Contact",
}
const PREFIX_GROUPS = { h: "Hero", p: "Panel", f: "Philosophy / footer" }
const order = Object.keys(TITLES)
const short = (s) => (s.length > 42 ? `${s.slice(0, 40).trim()}…` : s)

const pages = readdirSync(dir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => {
    const id = f.replace(/\.json$/, "")
    const { entries } = JSON.parse(readFileSync(join(dir, f), "utf8"))
    // Name each group after its first longer text, so editors recognise the block.
    const firstText = {}
    for (const e of entries) {
      const g = e.group ?? `${e.key[0]}${e.section ?? 0}`
      if (!firstText[g] && e.en.split(" ").length >= 2) firstText[g] = e.en
    }
    const groups = [...new Set(entries.map((e) => e.group ?? `${e.key[0]}${e.section ?? 0}`))]
    return {
      id,
      title: TITLES[id] ?? id,
      groups: groups.map((g, i) => ({ name: `g${i + 1}`, title: `${i + 1}. ${short(firstText[g] ?? PREFIX_GROUPS[g[0]] ?? g)}`, key: g })),
      entries: entries.map((e) => ({ key: e.key, en: e.en, group: e.group ?? `${e.key[0]}${e.section ?? 0}` })),
    }
  })
  .map((p) => ({ ...p, entries: p.entries.map((e) => ({ ...e, group: p.groups.find((g) => g.key === e.group).name })), groups: p.groups.map(({ name, title }) => ({ name, title })) }))
  .sort((a, b) => (order.indexOf(a.id) + 1 || 99) - (order.indexOf(b.id) + 1 || 99))

writeFileSync("apps/web/lib/copy/manifest.json", JSON.stringify({ pages }, null, 1) + "\n")
console.log(`manifest: ${pages.length} pages, ${pages.reduce((n, p) => n + p.entries.length, 0)} texts`)
