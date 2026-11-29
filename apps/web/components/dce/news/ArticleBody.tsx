import type { JSX } from "react"
import { PortableText, type PortableTextComponents } from "@portabletext/react"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p style={{ margin: "0 0 24px", fontSize: 19, lineHeight: 1.7, color: "#2A2E34" }}>{children}</p>,
    h2: ({ children }) => <h2 style={{ margin: "48px 0 18px", fontFamily: HEAD, fontWeight: 600, fontSize: 32, letterSpacing: "-0.025em", lineHeight: 1.1 }}>{children}</h2>,
    h3: ({ children }) => <h3 style={{ margin: "36px 0 14px", fontFamily: HEAD, fontWeight: 600, fontSize: 24, letterSpacing: "-0.02em", lineHeight: 1.15 }}>{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote style={{ margin: "40px 0", padding: "4px 0 4px 28px", borderLeft: "3px solid #C8102E" }}>
        <p style={{ margin: 0, fontFamily: HEAD, fontWeight: 600, fontSize: 30, letterSpacing: "-0.02em", lineHeight: 1.25 }}>{children}</p>
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul style={{ margin: "0 0 24px", paddingLeft: 22, fontSize: 19, lineHeight: 1.7, color: "#2A2E34" }}>{children}</ul>,
    number: ({ children }) => <ol style={{ margin: "0 0 24px", paddingLeft: 22, fontSize: 19, lineHeight: 1.7, color: "#2A2E34" }}>{children}</ol>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = (value as { href?: string } | undefined)?.href ?? "#"
      return <a href={href} style={{ color: "#C8102E", textUnderlineOffset: 3 }}>{children}</a>
    },
    strong: ({ children }) => <strong style={{ fontWeight: 600, color: "#16181C" }}>{children}</strong>,
  },
}

export function ArticleBody({ value }: { value: unknown }): JSX.Element | null {
  if (!Array.isArray(value) || value.length === 0) return null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <PortableText value={value as any} components={components} />
}
