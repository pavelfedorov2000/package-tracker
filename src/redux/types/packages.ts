import { ActionType } from "../actionsList";
import { Package } from "../../interfaces/Package";

export interface PackagesState {
    packages?: Package[];
    loading: boolean;
    error?: string;
}

interface FetchPackagesAction {
    type: ActionType.FetchPackages;
}

interface FetchPackagesSuccessAction {
    type: ActionType.FetchPackagesSuccess;
    payload: Package[]
}

interface AddPackageAction {
    type: typeof ActionType.AddPackage;
    payload?: Package;
}

interface CreatePackageAction {
    type: ActionType.CreatePackage;
    payload?: Package;
}

interface EditPackageAction {
    type: ActionType.EditPackage;
    payload?: Package;
}

interface UpdatePackageAction {
    type: ActionType.EditPackage;
    payload?: Package;
}

interface MarkDeliveredAction {
    type: ActionType.MarkDelivered;
}

interface MarkDeliveredSuccessAction {
    type: ActionType.MarkDeliveredSuccess;
    payload?: string;
}

interface MarkDeliveredErrorAction {
    type: ActionType.MarkDeliveredError;
    payload?: string;
}

interface DeletePackage {
    type: typeof ActionType.DeletePackage;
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