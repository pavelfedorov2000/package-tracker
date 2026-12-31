import { TCarrier } from '@entities/carrier';
import { PACKAGE_FORM_ACTION_TYPES } from '../constants';

export type TPackageFormState = {
  trackingCode: string;
  carrier: TCarrier;
  userTitle: string;
};

export type TPackageFormRootState = {
  packageForm: TPackageFormState;
};

export type TPackageFormAction =
  | {
      type: typeof PACKAGE_FORM_ACTION_TYPES.setTrackingCode;
      payload: string;
    }
  | { type: typeof PACKAGE_FORM_ACTION_TYPES.setCarrier; payload: TCarrier }
  | { type: typeof PACKAGE_FORM_ACTION_TYPES.setUserTitle; payload: string }
  | {
      type: typeof PACKAGE_FORM_ACTION_TYPES.resetPackageForm;
      payload?: Partial<TPackageFormState>;
    };
