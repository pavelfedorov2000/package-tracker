import { TRACKING_STATUSES } from '../constants/trackingStatuses';
import { Package } from '../interfaces/Package';

/** A package is delivered by the carrier status or by the mark of the user. */
export const getIsDelivered = (item?: Package) =>
  item?.userDeliveryMark === true ||
  item?.status === TRACKING_STATUSES.delivered;
