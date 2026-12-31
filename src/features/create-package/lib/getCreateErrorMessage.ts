import { isAxiosError } from 'axios';

import {
  CREATE_PACKAGE_MESSAGES,
  UNSUPPORTED_CARRIER_ERROR,
} from '../model/constants';

export const getCreateErrorMessage = (error: unknown) => {
  const isUnsupportedCarrier =
    isAxiosError(error) &&
    error.response?.data?.detail === UNSUPPORTED_CARRIER_ERROR;

  return isUnsupportedCarrier
    ? CREATE_PACKAGE_MESSAGES.unsupportedCarrier
    : CREATE_PACKAGE_MESSAGES.error;
};
