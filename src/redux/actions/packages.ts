import { isAxiosError } from 'axios';
import { showMessage } from 'react-native-flash-message';
import { Dispatch } from 'redux';

import { API_ENDPOINTS } from '../../constants/apiEndpoints';
import { ERROR_MESSAGES } from '../../constants/errorMessages';
import { FLASH_MESSAGES } from '../../constants/flashMessages';
import { COLORS } from '../../constants/theme';
import { Carrier } from '../../interfaces/Carrier';
import { Package } from '../../interfaces/Package';
import { apiClient, getUserId } from '../../services/ApiService';
import { showErrorMessage } from '../../utils/showErrorMessage';
import { ACTION_TYPES } from '../actionsList';
import { PackagesAction } from '../types/packages';

const UNSUPPORTED_CARRIER_ERROR =
  'Failed to get tracker data about package: The carrier you have provided is not supported by EasyPost. Please confirm the carrier is entered correctly and is currently supported.';

export const fetchPackages = () => {
  return async (dispatch: Dispatch<PackagesAction>) => {
    dispatch({ type: ACTION_TYPES.fetchPackages });
    const userId = await getUserId();
    const response = await apiClient.get(API_ENDPOINTS.getTrackers(userId));
    dispatch({
      type: ACTION_TYPES.fetchPackagesSuccess,
      payload: response.data,
    });
  };
};

export const addPackage = (data: Package) => ({
  type: ACTION_TYPES.addPackage,
  payload: data,
});

/** Resolves to `true` when the package is created. */
export const createPackage = (
  userTitle?: string,
  trackingCode?: string,
  carrier?: Carrier,
) => {
  return async (dispatch: Dispatch<PackagesAction>) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.createTracker, {
        trackingCode,
        carrier: carrier?.readable,
        userTitle: userTitle ?? `Tracking #${trackingCode}`,
        testMode: false,
      });
      dispatch({
        type: ACTION_TYPES.addPackage,
        payload: response.data,
      });

      showMessage({
        message: FLASH_MESSAGES.added,
        type: 'default',
        backgroundColor: COLORS.whiteOpacity70,
        color: COLORS.black,
      });
      return true;
    } catch (error) {
      const isUnsupportedCarrier =
        isAxiosError(error) &&
        error.response?.data?.detail === UNSUPPORTED_CARRIER_ERROR;

      showErrorMessage(
        isUnsupportedCarrier
          ? ERROR_MESSAGES.unsupportedCarrier
          : ERROR_MESSAGES.createPackage,
      );
      return false;
    }
  };
};

export const editPackage = (data: Package) => ({
  type: ACTION_TYPES.editPackage,
  payload: data,
});

/** Resolves to `true` when the changes are saved. */
export const updatePackage = (
  id: string,
  userTitle?: string,
  trackingCode?: string,
) => {
  return async (dispatch: Dispatch<PackagesAction>) => {
    try {
      const userId = await getUserId();
      const response = await apiClient.patch(
        API_ENDPOINTS.getTracker(userId, id),
        {
          userTitle: userTitle ?? `Tracking #${trackingCode}`,
        },
      );
      dispatch({
        type: ACTION_TYPES.editPackage,
        payload: response.data,
      });
      return true;
    } catch {
      showErrorMessage(ERROR_MESSAGES.updatePackage);
      return false;
    }
  };
};

/** Resolves to `true` when the package is marked. */
export const markDelivered = (id: string) => {
  return async (dispatch: Dispatch<PackagesAction>) => {
    try {
      dispatch({
        type: ACTION_TYPES.markDelivered,
        payload: id,
      });
      const userId = await getUserId();
      const response = await apiClient.patch(
        API_ENDPOINTS.getTracker(userId, id),
        {
          userDeliveryMark: true,
        },
      );
      dispatch({
        type: ACTION_TYPES.markDeliveredSuccess,
        payload: response.data,
      });
      return true;
    } catch {
      dispatch({
        type: ACTION_TYPES.markDeliveredError,
        payload: 'Something went wrong',
      });
      showErrorMessage(ERROR_MESSAGES.markDelivered);
      return false;
    }
  };
};

/** Resolves to `true` when the package is deleted. */
export const deletePackage = (id: string) => {
  return async (dispatch: Dispatch<PackagesAction>) => {
    try {
      const userId = await getUserId();
      await apiClient.delete(API_ENDPOINTS.getTracker(userId, id));
      dispatch({
        type: ACTION_TYPES.deletePackage,
        payload: id,
      });
      return true;
    } catch {
      showErrorMessage(ERROR_MESSAGES.deletePackage);
      return false;
    }
  };
};
