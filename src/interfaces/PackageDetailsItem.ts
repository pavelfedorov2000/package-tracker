export interface PackageDetailsItem {
    datetime: string;
    message: string;
    status: string;
    trackingLocation: {
        city: string | null;
        coutry?: string | null;
    }
}