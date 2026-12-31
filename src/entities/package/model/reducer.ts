import { PACKAGE_ACTION_TYPES, TRACKING_STATUSES } from './constants';
import { TPackage, TPackagesAction, TPackagesState } from './types';

const initialState: TPackagesState = {
  packages: [],
  isLoading: false,
  isMarkingDelivered: false,
};

const updateInList = (packages: TPackage[], changedPackage: TPackage) =>
  packages.map((item) =>
    item.id === changedPackage.id ? { ...item, ...changedPackage } : item,
  );

export const packagesReducer = (
  state = initialState,
  action: TPackagesAction,
): TPackagesState => {
  switch (action.type) {
    case PACKAGE_ACTION_TYPES.fetchPackages: {
      return { ...state, isLoading: true, error: undefined };
    }
    case PACKAGE_ACTION_TYPES.fetchPackagesSuccess: {
      return { ...state, packages: action.payload, isLoading: false };
    }
    case PACKAGE_ACTION_TYPES.fetchPackagesError: {
      return { ...state, isLoading: false, error: action.payload };
    }
    case PACKAGE_ACTION_TYPES.addPackage: {
      return { ...state, packages: [...state.packages, action.payload] };
    }
    case PACKAGE_ACTION_TYPES.editPackage: {
      return {
        ...state,
        packages: updateInList(state.packages, action.payload),
      };
    }
    case PACKAGE_ACTION_TYPES.deletePackage: {
      return {
        ...state,
        packages: state.packages.filter(({ id }) => id !== action.payload),
      };
    }
    case PACKAGE_ACTION_TYPES.markDelivered: {
      return { ...state, isMarkingDelivered: true, error: undefined };
    }
    case PACKAGE_ACTION_TYPES.markDeliveredSuccess: {
      return {
        ...state,
        isMarkingDelivered: false,
        packages: updateInList(state.packages, {
          ...action.payload,
          userDeliveryMark: true,
          status: TRACKING_STATUSES.delivered,
        }),
      };
    }
    case PACKAGE_ACTION_TYPES.markDeliveredError: {
      return { ...state, isMarkingDelivered: false, error: action.payload };
    }
    default: {
      return state;
    }
  }
};
