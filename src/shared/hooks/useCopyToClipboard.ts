import { useCallback } from 'react';
import * as Clipboard from 'expo-clipboard';

import { showInfoMessage } from '@shared/lib';

const COPIED_MESSAGE = 'Copied to clipboard';

export const useCopyToClipboard = () =>
  useCallback(async (text: string) => {
    await Clipboard.setStringAsync(text);
    showInfoMessage(COPIED_MESSAGE);
  }, []);
