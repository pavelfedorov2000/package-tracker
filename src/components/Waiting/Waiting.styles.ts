import { StyleSheet } from 'react-native';

import { COLORS, FONT_SIZES, OFFSETS } from '../../constants/theme';

export const styles = StyleSheet.create({
  waiting: {
    alignItems: 'center',
    textAlign: 'center',
    marginTop: 70,
  },
  waitingIcon: {
    width: 56,
    height: 56,
    marginBottom: OFFSETS.m,
  },
  waitingText: {
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    letterSpacing: -0.5,
    color: COLORS.gray,
  },
});
