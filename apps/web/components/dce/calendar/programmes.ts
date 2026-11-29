export type ProgrammeId = "all" | "tp" | "nt" | "gk"

export const PROGRAMMES: Array<{ id: ProgrammeId; label: string; slugs?: string[]; groups: Array<{ slug: string; label: string }> }> = [
  { id: "all", label: "All", groups: [] },
  {
    id: "tp", label: "Talent Pool", slugs: ["u14", "u15", "u16", "girls"],
    groups: [ { slug: "u14", label: "U14" }, { slug: "u15", label: "U15" }, { slug: "u16", label: "U16" }, { slug: "girls", label: "Girls U14–16" } ],
  },
  {
    id: "nt", label: "National Teams", slugs: ["u18", "u18m", "u18w", "u20"],
    groups: [ { slug: "u18m", label: "U18 Men" }, { slug: "u18w", label: "U18 Women" }, { slug: "u20", label: "U20 Men" } ],
  },
  { id: "gk", label: "Goalies", slugs: ["goalies", "goalie", "goalie-development"], groups: [] },
]

/** Category slugs that belong to a programme, or a single group inside it. */
export function slugsFor(programme: string | null | undefined, group?: string | null): string[] | undefined {
  const p = PROGRAMMES.find((x) => x.id === programme)
  if (!p || p.id === "all") return undefined
  if (group && group !== "all") return group === "u18m" || group === "u18w" ? [group, "u18"] : [group]
  return p.slugs
}
