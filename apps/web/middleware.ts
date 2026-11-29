import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"
import {
  coachPortalRoutePrefixes,
  isCoachPortalEnabled,
} from "@/lib/featureFlags"

const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/news(.*)",
  "/(.*)", // Static pages like 'our-philosophy', 'tryout-info'
])

const isPortalRoute = createRouteMatcher(["/portal(.*)"])

const isHiddenCoachRoute = (pathname: string) =>
  coachPortalRoutePrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  )

export default clerkMiddleware(async (auth, req) => {
  // While the coach portal is hidden, its routes behave as if they do not exist.
  if (!isCoachPortalEnabled && isHiddenCoachRoute(req.nextUrl.pathname)) {
    return NextResponse.rewrite(new URL("/__not-found", req.url), {
      status: 404,
    })
  }

  if (isPortalRoute(req)) {
    await auth.protect()
  } else if (!isPublicRoute(req)) {
    await auth.protect()
  }
})

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
}
