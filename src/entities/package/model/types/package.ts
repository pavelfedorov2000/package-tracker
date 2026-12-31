import { TTrackingStatus } from '../constants';
import { TTrackingDetail } from './trackingDetail';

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
