import { Carrier } from '../../interfaces/Carrier';
import { ACTION_TYPES } from '../actionsList';

export const addTrackingCode = (data: string) => ({
  type: ACTION_TYPES.addTrackingCode,
  payload: data,
});

export const addCarrier = (data: Carrier) => ({
  type: ACTION_TYPES.addCarrier,
  payload: data,
});

export const addPackageTitle = (data: string) => ({
  type: ACTION_TYPES.addPackageTitle,
  payload: data,
});
