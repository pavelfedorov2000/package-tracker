import * as StoreReview from 'expo-store-review';
import { Alert, Linking, Platform } from 'react-native';
import { STORE_URLS } from '../config/store';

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
    Alert.alert('Unable to open the store', 'Please try again later');
  }
};
