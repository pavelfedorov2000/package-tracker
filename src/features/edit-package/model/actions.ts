import { Dispatch } from 'redux';

import {
  PACKAGE_ACTIONS,
  TPackagesAction,
  updatePackage,
} from '@entities/package';
import { EDIT_PACKAGE_MESSAGES } from './constants';

import { showErrorMessage, showInfoMessage } from '@shared/lib';

/** Resolves to `true` when the changes are saved. */
export const editPackage =
  (id: string, userTitle: string) =>
  async (dispatch: Dispatch<TPackagesAction>) => {
    try {
      dispatch(PACKAGE_ACTIONS.edit(await updatePackage(id, { userTitle })));
      showInfoMessage(EDIT_PACKAGE_MESSAGES.success);

      return true;
    } catch {
      showErrorMessage(EDIT_PACKAGE_MESSAGES.error);

      return false;
    }
  };
