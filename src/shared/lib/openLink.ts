import { Linking } from 'react-native';

import { showErrorMessage } from './showErrorMessage';

const OPEN_LINK_ERROR = 'Unable to open the link';

export const openLink = async (url: string) => {
  try {
    await Linking.openURL(url);
  } catch {
    showErrorMessage(OPEN_LINK_ERROR);
  }
};
