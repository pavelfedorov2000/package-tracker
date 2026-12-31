import { Dispatch } from 'redux';

import { getPackages } from '../api';
import { PACKAGE_ACTION_TYPES } from './constants';
import { TPackage, TPackagesAction } from './types';

export const fetchPackages =
  () => async (dispatch: Dispatch<TPackagesAction>) => {
    dispatch({ type: PACKAGE_ACTION_TYPES.fetchPackages });
    dispatch({
      type: PACKAGE_ACTION_TYPES.fetchPackagesSuccess,
      payload: await getPackages(),
    });
  };

/** Plain actions that change the list in the store after the requests in features. */
export const PACKAGE_ACTIONS = {
  add: (payload: TPackage) => ({
    type: PACKAGE_ACTION_TYPES.addPackage,
    payload,
  }),
  edit: (payload: TPackage) => ({
    type: PACKAGE_ACTION_TYPES.editPackage,
    payload,
  }),
  delete: (id: string) => ({
    type: PACKAGE_ACTION_TYPES.deletePackage,
    payload: id,
  }),
  markDelivered: () => ({ type: PACKAGE_ACTION_TYPES.markDelivered }),
  markDeliveredSuccess: (payload: TPackage) => ({
    type: PACKAGE_ACTION_TYPES.markDeliveredSuccess,
    payload,
  }),
  markDeliveredError: (payload: string) => ({
    type: PACKAGE_ACTION_TYPES.markDeliveredError,
    payload,
  }),
};
