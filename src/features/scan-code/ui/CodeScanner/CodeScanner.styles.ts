import { StyleSheet } from 'react-native';

import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '@shared/constants';

export const styles = StyleSheet.create({
  camera: {
    width: 260,
    height: 260,
  },
  text: {
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    color: COLORS.white,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  button: {
    paddingVertical: OFFSETS.m,
    paddingHorizontal: OFFSETS.xl,
    borderRadius: BORDER_RADIUSES.button,
    backgroundColor: COLORS.white,
  },
});
