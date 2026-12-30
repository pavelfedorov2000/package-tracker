import { IMAGES } from '../../assets/images';

/** Statuses of the EasyPost tracker, which the API returns as is. */
export const TRACKING_STATUSES = {
  unknown: 'unknown',
  preTransit: 'pre_transit',
  inTransit: 'in_transit',
  outForDelivery: 'out_for_delivery',
  delivered: 'delivered',
  availableForPickup: 'available_for_pickup',
  returnToSender: 'return_to_sender',
  failure: 'failure',
  cancelled: 'cancelled',
  error: 'error',
} as const;

export type TTrackingStatus =
  (typeof TRACKING_STATUSES)[keyof typeof TRACKING_STATUSES];

export const STATUS_GROUPS = {
  shipping: 'Shipping',
  delivered: 'Delivered',
  waiting: 'Waiting',
  error: 'Error',
} as const;

export type TStatusGroup = (typeof STATUS_GROUPS)[keyof typeof STATUS_GROUPS];

export const STATUS_FILTERS = {
  all: 'All',
  shipping: STATUS_GROUPS.shipping,
  delivered: STATUS_GROUPS.delivered,
} as const;

export type TStatusFilter =
  (typeof STATUS_FILTERS)[keyof typeof STATUS_FILTERS];

export const TRACKING_STATUS_GROUPS: Record<TTrackingStatus, TStatusGroup> = {
  [TRACKING_STATUSES.unknown]: STATUS_GROUPS.waiting,
  [TRACKING_STATUSES.preTransit]: STATUS_GROUPS.shipping,
  [TRACKING_STATUSES.inTransit]: STATUS_GROUPS.shipping,
  [TRACKING_STATUSES.outForDelivery]: STATUS_GROUPS.shipping,
  [TRACKING_STATUSES.delivered]: STATUS_GROUPS.delivered,
  [TRACKING_STATUSES.availableForPickup]: STATUS_GROUPS.delivered,
  [TRACKING_STATUSES.returnToSender]: STATUS_GROUPS.error,
  [TRACKING_STATUSES.failure]: STATUS_GROUPS.error,
  [TRACKING_STATUSES.cancelled]: STATUS_GROUPS.error,
  [TRACKING_STATUSES.error]: STATUS_GROUPS.error,
};

export const STATUS_GROUP_ICONS = {
  [STATUS_GROUPS.waiting]: IMAGES.waitingIcon,
  [STATUS_GROUPS.shipping]: IMAGES.shippingIcon,
  [STATUS_GROUPS.delivered]: IMAGES.deliveredIcon,
  [STATUS_GROUPS.error]: IMAGES.errorIcon,
} as const;
