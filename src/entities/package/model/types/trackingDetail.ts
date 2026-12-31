import { TTrackingStatus } from './trackingStatus';

export type TTrackingDetail = {
  datetime: string;
  message: string;
  status: TTrackingStatus;
  trackingLocation: {
    city: string | null;
    coutry?: string | null;
  };
};
