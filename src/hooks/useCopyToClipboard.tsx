import * as Clipboard from 'expo-clipboard';
import { showMessage } from 'react-native-flash-message';
import { Colors } from '../enum/theme/color';
import { flashMassage } from '../enum/flashMessage';

export default function useCopyToClipboard() {
  const copyToClipboard = async (text: string) => {
    await Clipboard.setStringAsync(text);

    showMessage({
      message: flashMassage.Copied,
      type: 'default',
      backgroundColor: Colors.BACKGROUND_COLOR_GRAY_OPACITY10,
      color: Colors.BLACK,
    });
  };

  return [copyToClipboard];
}
