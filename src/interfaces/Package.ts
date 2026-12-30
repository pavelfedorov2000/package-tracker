import { TTrackingStatus } from '../constants/trackingStatuses';
import { PackageDetailsItem } from './PackageDetailsItem';

export interface Package {
    carrier?: string;
    userTitle?: string;
    trackingCode: string;
    status: TTrackingStatus;
    createdAt: string;
    id: string;
    trackingDetails: PackageDetailsItem[];
    updatedAt: string;
    isActive: boolean;
    userDeliveryMark: boolean;
}
