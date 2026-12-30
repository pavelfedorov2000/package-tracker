import { PackageDetailsItem } from './PackageDetailsItem';

export interface Package {
    carrier?: string;
    userTitle?: string;
    trackingCode: string;
    status: string;
    createdAt: string;
    id: string;
    trackingDetails: PackageDetailsItem[];
    updatedAt: string;
    isActive: boolean;
    userDeliveryMark: boolean;
}
