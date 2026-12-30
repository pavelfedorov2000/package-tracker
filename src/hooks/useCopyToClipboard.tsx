import * as Clipboard from 'expo-clipboard';
import { showMessage } from 'react-native-flash-message';
import { COLORS } from '../constants/theme';
import { FLASH_MESSAGES } from '../constants/flashMessages';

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
