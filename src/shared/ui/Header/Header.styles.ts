import { StyleSheet } from 'react-native';

import { COLORS, FONT_SIZES, OFFSETS } from '@shared/constants';

import { globalStyle } from '@shared/styles';

export const styles = StyleSheet.create({
  wrapper: {
    ...globalStyle.flexRowCenter,
    marginHorizontal: -OFFSETS.l,
  },
  title: {
    flex: 2.5,
    paddingVertical: OFFSETS.s,
    paddingHorizontal: OFFSETS.s,
    fontWeight: 'bold',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.408,
    color: COLORS.black,
    textAlign: 'center',
  },
  buttonIconsWrapper: {
    flex: 1.25,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingRight: OFFSETS.l,
  },
  buttonIcon: {
    marginLeft: OFFSETS.l,
  },
  textButton: {
    fontSize: FONT_SIZES.m,
    fontWeight: 'bold',
    color: COLORS.violet,
  },
});
