import { TTrackingStatus } from '../constants';

export type TTrackingDetail = {
  datetime: string;
  message: string;
  status: TTrackingStatus;
  trackingLocation: {
    city: string | null;
    coutry?: string | null;
  };
};
