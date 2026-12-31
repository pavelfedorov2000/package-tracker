import { TTrackingDetail } from './trackingDetail';
import { TTrackingStatus } from './trackingStatus';

export type TPackage = {
  carrier?: string;
  userTitle?: string;
  trackingCode: string;
  status: TTrackingStatus;
  createdAt: string;
  id: string;
  trackingDetails: TTrackingDetail[];
  updatedAt: string;
  isActive: boolean;
  userDeliveryMark: boolean;
};
