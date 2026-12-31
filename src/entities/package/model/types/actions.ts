import { PACKAGE_ACTION_TYPES } from '../constants';
import { TPackage } from './package';

type TFetchPackagesAction = {
  type: typeof PACKAGE_ACTION_TYPES.fetchPackages;
};

type TFetchPackagesSuccessAction = {
  type: typeof PACKAGE_ACTION_TYPES.fetchPackagesSuccess;
  payload: TPackage[];
};

type TFetchPackagesErrorAction = {
  type: typeof PACKAGE_ACTION_TYPES.fetchPackagesError;
  payload: string;
};

type TAddPackageAction = {
  type: typeof PACKAGE_ACTION_TYPES.addPackage;
  payload: TPackage;
};

type TEditPackageAction = {
  type: typeof PACKAGE_ACTION_TYPES.editPackage;
  payload: TPackage;
};

type TDeletePackageAction = {
  type: typeof PACKAGE_ACTION_TYPES.deletePackage;
  payload: string;
};

type TMarkDeliveredAction = {
  type: typeof PACKAGE_ACTION_TYPES.markDelivered;
};

type TMarkDeliveredSuccessAction = {
  type: typeof PACKAGE_ACTION_TYPES.markDeliveredSuccess;
  payload: TPackage;
};

type TMarkDeliveredErrorAction = {
  type: typeof PACKAGE_ACTION_TYPES.markDeliveredError;
  payload: string;
};

export type TPackagesAction =
  | TFetchPackagesAction
  | TFetchPackagesSuccessAction
  | TFetchPackagesErrorAction
  | TAddPackageAction
  | TEditPackageAction
  | TDeletePackageAction
  | TMarkDeliveredAction
  | TMarkDeliveredSuccessAction
  | TMarkDeliveredErrorAction;
