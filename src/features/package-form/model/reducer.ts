import { CARRIER_PLACEHOLDER } from '@entities/carrier';
import { PACKAGE_FORM_ACTION_TYPES } from './constants';
import { TPackageFormAction, TPackageFormState } from './types';

const initialState: TPackageFormState = {
  trackingCode: '',
  carrier: CARRIER_PLACEHOLDER,
  userTitle: '',
};

export const packageFormReducer = (
  state = initialState,
  action: TPackageFormAction,
): TPackageFormState => {
  switch (action.type) {
    case PACKAGE_FORM_ACTION_TYPES.setTrackingCode: {
      return { ...state, trackingCode: action.payload };
    }
    case PACKAGE_FORM_ACTION_TYPES.setCarrier: {
      return { ...state, carrier: action.payload };
    }
    case PACKAGE_FORM_ACTION_TYPES.setUserTitle: {
      return { ...state, userTitle: action.payload };
    }
    case PACKAGE_FORM_ACTION_TYPES.resetPackageForm: {
      return { ...initialState, ...action.payload };
    }
    default: {
      return state;
    }
  }
};
