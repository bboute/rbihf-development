"use client"

import { useEffect, useState } from "react"

/** Whole days until `to` (ISO date). Renders on the client so it is never stale. */
export function Countdown({ to }: { to: string }) {
  const calc = () => Math.max(0, Math.ceil((new Date(to).getTime() - Date.now()) / 86400000))
  const [days, setDays] = useState<number | null>(null)
  useEffect(() => {
    setDays(calc())
    const t = setInterval(() => setDays(calc()), 60 * 60 * 1000)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to])
  return <>{days ?? "–"}</>
}
