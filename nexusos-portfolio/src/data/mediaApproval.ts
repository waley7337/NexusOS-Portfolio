/**
 * True only in builds made with PORTFOLIO_DISPOMONSTER_MEDIA=approved, which
 * also copies the private DispoMonster media into the output. Default builds
 * never reference or ship those files.
 */
export const DISPOMONSTER_MEDIA_APPROVED: boolean =
  typeof __DISPOMONSTER_MEDIA_APPROVED__ !== "undefined" && __DISPOMONSTER_MEDIA_APPROVED__;
