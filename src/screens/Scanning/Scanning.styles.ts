import { StyleSheet } from 'react-native';

import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../../constants/theme';
import { globalStyle } from '../../styles/style';

export const styles = StyleSheet.create({
  inner: {
    ...globalStyle.appBg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 30,
  },
  closeIcon: {
    width: '100%',
    height: '100%',
  },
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
