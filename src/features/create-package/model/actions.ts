import { Dispatch } from 'redux';

import {
  createPackage as createPackageRequest,
  PACKAGE_ACTIONS,
  TCreatePackageData,
  TPackagesAction,
} from '@entities/package';
import { getCreateErrorMessage } from '../lib';
import { CREATE_PACKAGE_MESSAGES } from './constants';

import { showErrorMessage, showInfoMessage } from '@shared/lib';
import { COLORS } from '@shared/constants';

/** Resolves to `true` when the package is created. */
export const createPackage =
  (data: TCreatePackageData) => async (dispatch: Dispatch<TPackagesAction>) => {
    try {
      dispatch(PACKAGE_ACTIONS.add(await createPackageRequest(data)));
      showInfoMessage(CREATE_PACKAGE_MESSAGES.success, COLORS.whiteOpacity70);

      return true;
    } catch (error) {
      showErrorMessage(getCreateErrorMessage(error));

      return false;
    }
  };
