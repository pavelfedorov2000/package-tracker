import type {
  STATUS_FILTERS,
  STATUS_GROUPS,
  TRACKING_STATUSES,
} from '../constants';

export type TTrackingStatus =
  (typeof TRACKING_STATUSES)[keyof typeof TRACKING_STATUSES];

export type TStatusGroup = (typeof STATUS_GROUPS)[keyof typeof STATUS_GROUPS];

export type TStatusFilter =
  (typeof STATUS_FILTERS)[keyof typeof STATUS_FILTERS];
