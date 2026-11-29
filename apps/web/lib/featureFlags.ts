/**
 * The coach portal (sign-in, portal, academy, club development, fundamentals,
 * admin tools) stays in the codebase but is completely hidden on the public
 * site unless NEXT_PUBLIC_COACH_PORTAL_ENABLED is "true".
 * Academy and Club Development additionally need their own flag.
 */
export const isCoachPortalEnabled =
  process.env.NEXT_PUBLIC_COACH_PORTAL_ENABLED === "true"

export const isAcademyEnabled =
  isCoachPortalEnabled && process.env.NEXT_PUBLIC_ACADEMY_ENABLED === "true"

export const isClubDevelopmentEnabled =
  isCoachPortalEnabled &&
  process.env.NEXT_PUBLIC_CLUB_DEVELOPMENT_ENABLED === "true"

/** Routes that belong to the coach portal and answer 404 while it is hidden. */
export const coachPortalRoutePrefixes = [
  "/portal",
  "/academy",
  "/club-development",
  "/clubs",
  "/fundamentals",
  "/admin",
  "/sign-in",
  "/sign-up",
  "/api/admin",
]
