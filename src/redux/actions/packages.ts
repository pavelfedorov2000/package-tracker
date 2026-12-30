import { Dispatch } from 'redux';
import jwt_decode from 'jwt-decode';
import { ACTION_TYPES } from '../actionsList';
import { Package } from '../../interfaces/Package';
import { Carrier } from '../../interfaces/Carrier';
import { apiClient, getTokenFromStorage } from '../../services/ApiService';
import { PackagesAction } from '../types/packages';
import { showMessage } from 'react-native-flash-message';
import { FLASH_MESSAGES } from '../../constants/flashMessages';
import { COLORS } from '../../constants/theme';
import { Alert } from 'react-native';

export const fetchPackages = () => {
  return async (dispatch: Dispatch<PackagesAction>) => {
    dispatch({ type: ACTION_TYPES.fetchPackages });
    const token = await getTokenFromStorage();
    const decoded = jwt_decode<{ user_id: string }>(token!);
    const response = await apiClient.get(
      `api/v1/users/${decoded.user_id}/trackers/`,
    );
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

export const createPackage = (
  userTitle?: string,
  trackingCode?: string,
  carrier?: Carrier,
) => {
  return async (dispatch: Dispatch<PackagesAction>) => {
    try {
      const response = await apiClient.post(`api/v1/tracker-create/`, {
        trackingCode: trackingCode,
        carrier: carrier?.readable,
        userTitle: userTitle ?? `Tracking #${trackingCode}`,
        testMode: false,
      });
      if (response.status === 400) {
        showMessage({
          message: response.data.detail,
          type: 'default',
          backgroundColor: COLORS.whiteOpacity70,
          color: COLORS.black,
        });
        return;
      }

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
    } catch (error) {
      Alert.alert(
        'Error',
        error.response &&
          error.response.data &&
          error.response.data.detail ===
            'Failed to get tracker data about package: The carrier you have provided is not supported by EasyPost. Please confirm the carrier is entered correctly and is currently supported.'
          ? 'The carrier you have provided is not currently supported. Please check your carrier name and try again.'
          : 'Sorry, the carrier is currently unavailable.',
      );
    }
  };
};

export const editPackage = (data: Package) => ({
  type: ACTION_TYPES.editPackage,
  payload: data,
});

export const updatePackage = (
  id: string,
  userTitle?: string,
  trackingCode?: string,
) => {
  return async (dispatch: Dispatch<PackagesAction>) => {
    try {
      const token = await getTokenFromStorage();
      const decoded = jwt_decode<{ user_id: string }>(token!);
      const response = await apiClient.patch(
        `api/v1/users/${decoded.user_id}/trackers/${id}/`,
        {
          userTitle: userTitle ?? `Tracking #${trackingCode}`,
        },
      );
      dispatch({
        type: ACTION_TYPES.editPackage,
        payload: response.data,
      });
    } catch (error) {
      console.log(error);
    }
  };
};

export const markDelivered = (id: string) => {
  return async (dispatch: Dispatch<PackagesAction>) => {
    try {
      dispatch({
        type: ACTION_TYPES.markDelivered,
        payload: id,
      });
      const token = await getTokenFromStorage();
      const decoded = jwt_decode<{ user_id: string }>(token!);
      await apiClient.patch(`api/v1/users/${decoded.user_id}/trackers/${id}/`, {
        userDeliveryMark: true,
      });
      dispatch({
        type: ACTION_TYPES.markDeliveredSuccess,
        payload: id,
      });
    } catch {
      dispatch({
        type: ACTION_TYPES.markDeliveredError,
        payload: 'Something went wrong',
      });
    }
  };
};

export const deletePackage = (id: string) => {
  return async (dispatch: Dispatch<PackagesAction>) => {
    const token = await getTokenFromStorage();
    const decoded = jwt_decode<{ user_id: string }>(token!);
    await apiClient.delete(`api/v1/users/${decoded.user_id}/trackers/${id}/`);
    dispatch({
      type: ACTION_TYPES.deletePackage,
      payload: id,
    });
  };
};
