import * as Clipboard from 'expo-clipboard';
import { showMessage } from 'react-native-flash-message';

import { FLASH_MESSAGES } from '../constants/flashMessages';
import { COLORS } from '../constants/theme';

export default function useCopyToClipboard() {
  const copyToClipboard = async (text: string) => {
    await Clipboard.setStringAsync(text);

    showMessage({
      message: FLASH_MESSAGES.copied,
      type: 'default',
      backgroundColor: COLORS.grayOpacity10,
      color: COLORS.black,
    });
  };

  return [copyToClipboard];
}
