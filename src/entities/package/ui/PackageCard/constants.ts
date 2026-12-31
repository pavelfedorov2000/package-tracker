import { STATUS_GROUPS } from '../../model';

import { IMAGES } from '@shared/assets';

export const STATUS_GROUP_ICONS = {
  [STATUS_GROUPS.waiting]: IMAGES.waitingIcon,
  [STATUS_GROUPS.shipping]: IMAGES.shippingIcon,
  [STATUS_GROUPS.delivered]: IMAGES.deliveredIcon,
  [STATUS_GROUPS.error]: IMAGES.errorIcon,
} as const;
