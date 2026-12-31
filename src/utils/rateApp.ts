import { Linking, Platform } from 'react-native';
import * as StoreReview from 'expo-store-review';

import { STORE_URLS } from '../config/store';
import { ERROR_MESSAGES } from '../constants/errorMessages';
import { showErrorMessage } from './showErrorMessage';

/** Shows the native review window, or opens the store page when it is not available. */
export const rateApp = async () => {
  try {
    if (await StoreReview.isAvailableAsync()) {
      await StoreReview.requestReview();
      return;
    }

    await Linking.openURL(
      Platform.OS === 'android' ? STORE_URLS.android : STORE_URLS.ios,
    );
  } catch {
    showErrorMessage(ERROR_MESSAGES.openStore);
  }
};
