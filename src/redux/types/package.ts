import { Carrier } from "../../interfaces/Carrier";
import { ACTION_TYPES } from "../actionsList";

export interface PackageState {
    id?: string;
    trackingCode?: string;
    carrier?: Carrier;
    userTitle?: string;
}

interface AddTrackingCode {
    type: typeof ACTION_TYPES.addTrackingCode;
    payload?: string;
}

interface AddCarrier {
    type: typeof ACTION_TYPES.addCarrier;
    payload?: Carrier;
}

interface AddPackageTitle {
    type: typeof ACTION_TYPES.addPackageTitle;
    payload?: string;
}

export type PackageAction =
    AddTrackingCode
    | AddCarrier
    | AddPackageTitle;
