import { TrackingStatus } from '../../enum/trackingStatus';
import { ActionType } from '../actionsList';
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
    case ActionType.FetchPackages: {
      return {
        loading: true,
        packages: [],
      };
    }
    case ActionType.FetchPackagesSuccess: {
      return {
        loading: false,
        packages: action.payload,
      };
    }
    case ActionType.AddPackage: {
      return {
        ...state,
        packages: [...state.packages, action.payload],
      };
    }
    case ActionType.EditPackage: {
      return {
        ...state,
        packages: state.packages?.map((item) => {
          return item.id === action.payload?.id
            ? {
                ...item,
                ...action.payload,
              }
            : item;
        }),
      };
    }
    case ActionType.MarkDelivered: {
      return {
        ...state,
        loading: true,
        error: undefined,
      };
    }
    case ActionType.MarkDeliveredSuccess: {
      return {
        ...state,
        loading: false,
        packages: state.packages?.map((item) => {
          return item.id === action.payload
            ? {
                ...item,
                userDeliveryMark: true,
                status: TrackingStatus.Delivered,
              }
            : item;
        }),
      };
    }
    case ActionType.MarkDeliveredError: {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    }
    case ActionType.DeletePackage: {
      return {
        ...state,
        packages: state.packages?.filter((item) => item.id !== action.payload),
      };
    }

    default: {
      return state;
    }
  }
};

export default packagesReducer;
