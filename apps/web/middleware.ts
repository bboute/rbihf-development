import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"
import {
  coachPortalRoutePrefixes,
  isCoachPortalEnabled,
} from "@/lib/featureFlags"
import { isLocale, LOCALE_COOKIE, negotiateLocale } from "@/lib/i18n"

const isPortalRoute = createRouteMatcher(["/portal(.*)"])

const isHiddenCoachRoute = (pathname: string) =>
  coachPortalRoutePrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  )

/** Paths that live outside the /nl /fr /en tree. */
const isUnlocalized = (pathname: string) =>
  pathname.startsWith("/api") ||
  pathname.startsWith("/trpc") ||
  pathname.startsWith("/feed/") ||
  pathname.startsWith("/monitoring") ||
  isHiddenCoachRoute(pathname)

export default clerkMiddleware(async (auth, req) => {
  const { pathname, search } = req.nextUrl
  const first = pathname.split("/")[1]

  // While the coach portal is hidden, its routes behave as if they do not exist.
  if (!isCoachPortalEnabled && isHiddenCoachRoute(pathname)) {
    return NextResponse.rewrite(new URL("/en/__not-found", req.url), { status: 404 })
  }

  // Public pages always carry a language: send /talent-pool to /nl/talent-pool etc.
  if (!isLocale(first) && !isUnlocalized(pathname)) {
    const saved = req.cookies.get(LOCALE_COOKIE)?.value
    const locale = isLocale(saved) ? saved : negotiateLocale(req.headers.get("accept-language"))
    const url = req.nextUrl.clone()
    url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`
    url.search = search
    return NextResponse.redirect(url, 307)
  }

  if (isPortalRoute(req)) {
    await auth.protect()
  }
})

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
}
