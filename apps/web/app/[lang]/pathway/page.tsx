import type { JSX } from "react"
import type { Metadata } from "next"
import { PathwayPage } from "@/components/dce/pathway/PathwayPage"

export const metadata: Metadata = {
  title: "The pathway — Development Center of Excellence",
  description: "From your club to the national team, step by step. Find out where a player stands this season.",
}

export default function Page(): JSX.Element {
  return <PathwayPage />
}
