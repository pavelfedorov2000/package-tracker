import { showMessage } from 'react-native-flash-message';

import { COLORS } from '@shared/constants';

export const showInfoMessage = (
  message: string,
  backgroundColor: string = COLORS.grayOpacity10,
) => {
  showMessage({
    message,
    type: 'default',
    backgroundColor,
    color: COLORS.black,
  });
};
