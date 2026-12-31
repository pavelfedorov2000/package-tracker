import { TCarrier } from '@entities/carrier';
import { PACKAGE_FORM_ACTION_TYPES } from './constants';
import { TPackageFormState } from './types';

export const setTrackingCode = (trackingCode: string) => ({
  type: PACKAGE_FORM_ACTION_TYPES.setTrackingCode,
  payload: trackingCode,
});

export const setCarrier = (carrier: TCarrier) => ({
  type: PACKAGE_FORM_ACTION_TYPES.setCarrier,
  payload: carrier,
});

export const setUserTitle = (userTitle: string) => ({
  type: PACKAGE_FORM_ACTION_TYPES.setUserTitle,
  payload: userTitle,
});

/** Clears the form. Pass the values that the form should be opened with. */
export const resetPackageForm = (values?: Partial<TPackageFormState>) => ({
  type: PACKAGE_FORM_ACTION_TYPES.resetPackageForm,
  payload: values,
});
