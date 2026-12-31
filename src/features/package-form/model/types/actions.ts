import { TCarrier } from '@entities/carrier';
import { PACKAGE_FORM_ACTION_TYPES } from '../constants';
import { TPackageFormState } from './packageForm';

type TSetTrackingCodeAction = {
  type: typeof PACKAGE_FORM_ACTION_TYPES.setTrackingCode;
  payload: string;
};

type TSetCarrierAction = {
  type: typeof PACKAGE_FORM_ACTION_TYPES.setCarrier;
  payload: TCarrier;
};

type TSetUserTitleAction = {
  type: typeof PACKAGE_FORM_ACTION_TYPES.setUserTitle;
  payload: string;
};

type TResetPackageFormAction = {
  type: typeof PACKAGE_FORM_ACTION_TYPES.resetPackageForm;
  payload?: Partial<TPackageFormState>;
};

export type TPackageFormAction =
  | TSetTrackingCodeAction
  | TSetCarrierAction
  | TSetUserTitleAction
  | TResetPackageFormAction;
