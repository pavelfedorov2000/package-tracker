import { Dispatch } from 'redux';

import {
  deletePackage as deletePackageRequest,
  PACKAGE_ACTIONS,
  TPackagesAction,
} from '@entities/package';
import { DELETE_PACKAGE_MESSAGES } from './constants';

import { showErrorMessage, showInfoMessage } from '@shared/lib';
import { COLORS } from '@shared/constants';

/** Resolves to `true` when the package is deleted. */
export const deletePackage =
  (id: string) => async (dispatch: Dispatch<TPackagesAction>) => {
    try {
      await deletePackageRequest(id);
      dispatch(PACKAGE_ACTIONS.delete(id));
      showInfoMessage(DELETE_PACKAGE_MESSAGES.success, COLORS.whiteOpacity80);

      return true;
    } catch {
      showErrorMessage(DELETE_PACKAGE_MESSAGES.error);

      return false;
    }
  };
