/** Fill {placeholders} in a translated text: fmt("{n} days", { n: 3 }). */
export function fmt(text: string | undefined, vars: Record<string, string | number> = {}): string {
  return (text ?? "").replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m))
}
