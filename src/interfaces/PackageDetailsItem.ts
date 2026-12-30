import { TTrackingStatus } from '../constants/trackingStatuses';

export interface PackageDetailsItem {
    datetime: string;
    message: string;
    status: TTrackingStatus;
    trackingLocation: {
        city: string | null;
        coutry?: string | null;
    }
}