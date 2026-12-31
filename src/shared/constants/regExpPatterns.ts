export const REG_EXP_PATTERNS = {
  tracker: /^users\/[^/]+\/trackers\/([^/]+)\/$/,
  trackers: /^users\/[^/]+\/trackers\/$/,
  /** 8–40 letters, digits and hyphens with at least one digit */
  trackingCode: /^(?=.*\d)[\da-z-]{8,40}$/i,
} as const;
