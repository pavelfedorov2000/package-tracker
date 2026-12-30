import { showMessage } from "react-native-flash-message";
import { Colors } from "../enum/theme/color";
import { flashMassage } from "../enum/flashMessage";
import Clipboard from '@react-native-clipboard/clipboard';

export default function useCopyToClipboard() {
    const copyToClipboard = (text: string) => {
        Clipboard.setString(text);

        showMessage({
            message: flashMassage.Copied,
            type: 'default',
            backgroundColor: Colors.BACKGROUND_COLOR_GRAY_OPACITY10,
            color: Colors.BLACK,
        });
    };

    return [copyToClipboard];
}