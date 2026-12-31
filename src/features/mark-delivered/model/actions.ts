import { Dispatch } from 'redux';

import {
  PACKAGE_ACTIONS,
  TPackagesAction,
  updatePackage,
} from '@entities/package';
import { MARK_DELIVERED_ERROR } from './constants';

import { showErrorMessage } from '@shared/lib';

/** Resolves to `true` when the package is marked. */
export const markDelivered =
  (id: string) => async (dispatch: Dispatch<TPackagesAction>) => {
    try {
      dispatch(PACKAGE_ACTIONS.markDelivered());
      dispatch(
        PACKAGE_ACTIONS.markDeliveredSuccess(
          await updatePackage(id, { userDeliveryMark: true }),
        ),
      );

      return true;
    } catch {
      dispatch(PACKAGE_ACTIONS.markDeliveredError(MARK_DELIVERED_ERROR));
      showErrorMessage(MARK_DELIVERED_ERROR);

      return false;
    }
  };
