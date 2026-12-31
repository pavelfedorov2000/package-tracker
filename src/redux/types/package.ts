import { TCarrier } from '@entities/carrier';
import { ACTION_TYPES } from '../actionsList';

export interface PackageState {
  trackingCode: string;
  carrier: TCarrier;
  userTitle: string;
}

interface AddTrackingCode {
  type: typeof ACTION_TYPES.addTrackingCode;
  payload: string;
}

interface AddCarrier {
  type: typeof ACTION_TYPES.addCarrier;
  payload: TCarrier;
}

interface AddPackageTitle {
  type: typeof ACTION_TYPES.addPackageTitle;
  payload: string;
}

export type PackageAction = AddTrackingCode | AddCarrier | AddPackageTitle;
