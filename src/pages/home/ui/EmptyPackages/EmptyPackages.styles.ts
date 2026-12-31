import { StyleSheet } from 'react-native';

import { COLORS, FONT_SIZES } from '@shared/constants';

export const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    marginTop: 128,
  },
  logo: {
    width: 81.5,
    height: 81.08,
    marginBottom: 22,
  },
  text: {
    fontWeight: 'normal',
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    letterSpacing: -0.5,
    color: COLORS.gray,
  },
});
