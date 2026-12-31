import { CARRIER_PLACEHOLDER } from '@entities/carrier';
import { ACTION_TYPES } from '../actionsList';
import { PackageAction, PackageState } from '../types/package';

const initialState: PackageState = {
  trackingCode: '',
  carrier: CARRIER_PLACEHOLDER,
  userTitle: '',
};

const packageReducer = (
  state = initialState,
  action: PackageAction,
): PackageState => {
  switch (action.type) {
    case ACTION_TYPES.addTrackingCode: {
      return {
        ...state,
        trackingCode: action.payload,
      };
    }
    case ACTION_TYPES.addCarrier: {
      return {
        ...state,
        carrier: action.payload,
      };
    }
    case ACTION_TYPES.addPackageTitle: {
      return {
        ...state,
        userTitle: action.payload,
      };
    }
    default: {
      return state;
    }
  }
};

export default packageReducer;
