import { PACKAGE_ACTION_TYPES } from '../constants';
import { TPackage } from './package';

export type TPackagesState = {
  packages: TPackage[];
  isLoading: boolean;
  error?: string;
};

export type TPackagesRootState = {
  packages: TPackagesState;
};

export type TPackagesAction =
  | { type: typeof PACKAGE_ACTION_TYPES.fetchPackages }
  | {
      type: typeof PACKAGE_ACTION_TYPES.fetchPackagesSuccess;
      payload: TPackage[];
    }
  | { type: typeof PACKAGE_ACTION_TYPES.addPackage; payload: TPackage }
  | { type: typeof PACKAGE_ACTION_TYPES.editPackage; payload: TPackage }
  | { type: typeof PACKAGE_ACTION_TYPES.deletePackage; payload: string }
  | { type: typeof PACKAGE_ACTION_TYPES.markDelivered }
  | {
      type: typeof PACKAGE_ACTION_TYPES.markDeliveredSuccess;
      payload: TPackage;
    }
  | { type: typeof PACKAGE_ACTION_TYPES.markDeliveredError; payload: string };
