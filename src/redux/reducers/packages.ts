import { TRACKING_STATUSES } from '../../constants/trackingStatuses';
import { ACTION_TYPES } from '../actionsList';
import { PackagesAction, PackagesState } from '../types/packages';

const initialState: PackagesState = {
  packages: [],
  loading: false,
  error: undefined,
};

const packagesReducer = (
  state = initialState,
  action: PackagesAction,
): PackagesState => {
  switch (action.type) {
    case ACTION_TYPES.fetchPackages: {
      return {
        loading: true,
        packages: [],
      };
    }
    case ACTION_TYPES.fetchPackagesSuccess: {
      return {
        loading: false,
        packages: action.payload,
      };
    }
    case ACTION_TYPES.addPackage: {
      return {
        ...state,
        packages: [...state.packages, action.payload],
      };
    }
    case ACTION_TYPES.editPackage: {
      return {
        ...state,
        packages: state.packages.map((item) => {
          return item.id === action.payload.id
            ? {
                ...item,
                ...action.payload,
              }
            : item;
        }),
      };
    }
    case ACTION_TYPES.markDelivered: {
      return {
        ...state,
        loading: true,
        error: undefined,
      };
    }
    case ACTION_TYPES.markDeliveredSuccess: {
      return {
        ...state,
        loading: false,
        packages: state.packages.map((item) => {
          return item.id === action.payload.id
            ? {
                ...item,
                ...action.payload,
                userDeliveryMark: true,
                status: TRACKING_STATUSES.delivered,
              }
            : item;
        }),
      };
    }
    case ACTION_TYPES.markDeliveredError: {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    }
    case ACTION_TYPES.deletePackage: {
      return {
        ...state,
        packages: state.packages.filter((item) => item.id !== action.payload),
      };
    }

    default: {
      return state;
    }
  }
};

export default packagesReducer;
