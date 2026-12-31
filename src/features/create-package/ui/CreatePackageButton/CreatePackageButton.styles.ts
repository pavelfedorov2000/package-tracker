import { StyleSheet } from 'react-native';

import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '@shared/constants';

export const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.black,
    borderRadius: BORDER_RADIUSES.button,
    padding: OFFSETS.m,
    marginTop: OFFSETS.xs,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  text: {
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    color: COLORS.white,
    textAlign: 'center',
  },
});
