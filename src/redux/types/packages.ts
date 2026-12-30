import { ACTION_TYPES } from "../actionsList";
import { Package } from "../../interfaces/Package";

export interface PackagesState {
    packages?: Package[];
    loading: boolean;
    error?: string;
}

interface FetchPackagesAction {
    type: typeof ACTION_TYPES.fetchPackages;
}

interface FetchPackagesSuccessAction {
    type: typeof ACTION_TYPES.fetchPackagesSuccess;
    payload: Package[]
}

interface AddPackageAction {
    type: typeof ACTION_TYPES.addPackage;
    payload?: Package;
}

interface CreatePackageAction {
    type: typeof ACTION_TYPES.createPackage;
    payload?: Package;
}

interface EditPackageAction {
    type: typeof ACTION_TYPES.editPackage;
    payload?: Package;
}

interface UpdatePackageAction {
    type: typeof ACTION_TYPES.editPackage;
    payload?: Package;
}

interface MarkDeliveredAction {
    type: typeof ACTION_TYPES.markDelivered;
}

interface MarkDeliveredSuccessAction {
    type: typeof ACTION_TYPES.markDeliveredSuccess;
    payload?: string;
}

interface MarkDeliveredErrorAction {
    type: typeof ACTION_TYPES.markDeliveredError;
    payload?: string;
}

interface DeletePackage {
    type: typeof ACTION_TYPES.deletePackage;
    payload: string;
}

export type PackagesAction =
    FetchPackagesAction
    | FetchPackagesSuccessAction
    | AddPackageAction
    | CreatePackageAction
    | EditPackageAction
    | UpdatePackageAction
    | MarkDeliveredAction
    | MarkDeliveredSuccessAction
    | MarkDeliveredErrorAction
    | DeletePackage;