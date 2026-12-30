import { Carrier } from "../../interfaces/Carrier";
import { ActionType } from "../actionsList";

export interface PackageState {
    id?: string;
    trackingCode?: string;
    carrier?: Carrier;
    userTitle?: string;
}

interface AddTrackingCode {
    type: typeof ActionType.AddTrackingCode;
    payload?: string;
}

interface AddCarrier {
    type: typeof ActionType.AddCarrier;
    payload?: Carrier;
}

interface AddPackageTitle {
    type: typeof ActionType.AddPackageTitle;
    payload?: string;
}

export type PackageAction =
    AddTrackingCode
    | AddCarrier
    | AddPackageTitle;
