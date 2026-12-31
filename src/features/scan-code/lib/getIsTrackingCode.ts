import { REG_EXP_PATTERNS } from '@shared/constants';

/** Filters out links and other texts, but does not check that the package exists. */
export const getIsTrackingCode = (code: string) =>
  REG_EXP_PATTERNS.trackingCode.test(code);
