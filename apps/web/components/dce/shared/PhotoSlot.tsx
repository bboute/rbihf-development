import type { CSSProperties, JSX } from "react"

/** A photo area from the design. Shows the editor's photo when there is one,
    otherwise the grey placeholder block. */
export function PhotoSlot({ photo, style }: { photo?: string; style: CSSProperties }): JSX.Element {
  return (
    <div aria-hidden="true" style={{ ...style, overflow: "hidden" }}>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      ) : null}
    </div>
  )
}
