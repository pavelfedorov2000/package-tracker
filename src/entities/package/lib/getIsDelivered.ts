import { TPackage, TRACKING_STATUSES } from '../model';

/** A package is delivered by the carrier status or by the mark of the user. */
export const getIsDelivered = (item?: TPackage) =>
  item?.userDeliveryMark === true ||
  item?.status === TRACKING_STATUSES.delivered;
