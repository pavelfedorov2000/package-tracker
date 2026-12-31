import { StyleSheet } from 'react-native';

import { BORDER_RADIUSES, COLORS, OFFSETS } from '../../constants/theme';
import { globalStyle } from '../../styles/style';

export const styles = StyleSheet.create({
  button: {
    marginTop: OFFSETS.xs,
    padding: 11,
    ...globalStyle.flexRowCenter,
    justifyContent: 'center',
    backgroundColor: COLORS.black,
    borderRadius: BORDER_RADIUSES.button,
  },
  buttonIcon: {
    ...globalStyle.icon,
    marginRight: OFFSETS.s,
  },
  buttonText: {
    ...globalStyle.buttonText,
    fontWeight: 'bold',
  },
});
