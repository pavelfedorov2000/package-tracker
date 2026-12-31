import { showMessage } from 'react-native-flash-message';

import { COLORS } from '../constants/theme';

const ERROR_DURATION_MS = 4000;

/** Use it instead of `Alert.alert`, which does nothing on web. */
export const showErrorMessage = (message: string) => {
  showMessage({
    message,
    type: 'default',
    duration: ERROR_DURATION_MS,
    backgroundColor: COLORS.white,
    color: COLORS.red,
  });
};
