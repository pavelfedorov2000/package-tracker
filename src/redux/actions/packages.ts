import { isAxiosError } from 'axios';
import { Dispatch } from 'redux';

import { TCarrier } from '@entities/carrier';
import {
  createPackage as createPackageRequest,
  deletePackage as deletePackageRequest,
  PACKAGE_ACTIONS,
  TPackagesAction,
  updatePackage as updatePackageRequest,
} from '@entities/package';
import { ERROR_MESSAGES } from '../../constants/errorMessages';
import { FLASH_MESSAGES } from '../../constants/flashMessages';

import { showErrorMessage, showInfoMessage } from '@shared/lib';
import { COLORS } from '@shared/constants';

const UNSUPPORTED_CARRIER_ERROR =
  'Failed to get tracker data about package: The carrier you have provided is not supported by EasyPost. Please confirm the carrier is entered correctly and is currently supported.';

/** Resolves to `true` when the package is created. */
export const createPackage = (
  userTitle: string,
  trackingCode: string,
  carrier: TCarrier,
) => {
  return async (dispatch: Dispatch<TPackagesAction>) => {
    try {
      const newPackage = await createPackageRequest({
        trackingCode,
        carrier: carrier.readable,
        userTitle,
      });
      dispatch(PACKAGE_ACTIONS.add(newPackage));

      showInfoMessage(FLASH_MESSAGES.added, COLORS.whiteOpacity70);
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

/** Resolves to `true` when the changes are saved. */
export const updatePackage = (id: string, userTitle: string) => {
  return async (dispatch: Dispatch<TPackagesAction>) => {
    try {
      dispatch(
        PACKAGE_ACTIONS.edit(await updatePackageRequest(id, { userTitle })),
      );
      return true;
    } catch {
      showErrorMessage(ERROR_MESSAGES.updatePackage);
      return false;
    }
  };
};

/** Resolves to `true` when the package is marked. */
export const markDelivered = (id: string) => {
  return async (dispatch: Dispatch<TPackagesAction>) => {
    try {
      dispatch(PACKAGE_ACTIONS.markDelivered());
      dispatch(
        PACKAGE_ACTIONS.markDeliveredSuccess(
          await updatePackageRequest(id, { userDeliveryMark: true }),
        ),
      );

      return true;
    } catch {
      dispatch(PACKAGE_ACTIONS.markDeliveredError('Something went wrong'));
      showErrorMessage(ERROR_MESSAGES.markDelivered);

      return false;
    }
  };
};

/** Resolves to `true` when the package is deleted. */
export const deletePackage = (id: string) => {
  return async (dispatch: Dispatch<TPackagesAction>) => {
    try {
      await deletePackageRequest(id);
      dispatch(PACKAGE_ACTIONS.delete(id));

      return true;
    } catch {
      showErrorMessage(ERROR_MESSAGES.deletePackage);

      return false;
    }
  };
};
