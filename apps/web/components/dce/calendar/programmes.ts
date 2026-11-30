export type ProgrammeId = "all" | "tp" | "nt" | "gk"

export const PROGRAMMES: Array<{ id: ProgrammeId; key: string; slugs?: string[]; groups: Array<{ slug: string; key: string }> }> = [
  { id: "all", key: "f_all", groups: [] },
  {
    id: "tp", key: "f_talentPool", slugs: ["u14", "u15", "u16", "girls"],
    groups: [ { slug: "u14", key: "f_u14" }, { slug: "u15", key: "f_u15" }, { slug: "u16", key: "f_u16" }, { slug: "girls", key: "f_girls" } ],
  },
  {
    id: "nt", key: "f_nationalTeams", slugs: ["u18", "u18m", "u18w", "u20"],
    groups: [ { slug: "u18m", key: "f_u18m" }, { slug: "u18w", key: "f_u18w" }, { slug: "u20", key: "f_u20" } ],
  },
  { id: "gk", key: "f_goalies", slugs: ["goalies", "goalie", "goalie-development"], groups: [] },
]

/** Category slugs that belong to a programme, or a single group inside it. */
export function slugsFor(programme: string | null | undefined, group?: string | null): string[] | undefined {
  const p = PROGRAMMES.find((x) => x.id === programme)
  if (!p || p.id === "all") return undefined
  if (group && group !== "all") return group === "u18m" || group === "u18w" ? [group, "u18"] : [group]
  return p.slugs
}
