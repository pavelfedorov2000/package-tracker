import { Platform, StyleSheet } from 'react-native';

import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '@shared/constants';

import { globalStyle } from '@shared/styles';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    justifyContent: 'center',
    marginTop: Platform.OS === 'ios' ? 10 : -18,
    marginBottom: OFFSETS.m,
  },
  list: {
    height: 30,
    ...globalStyle.flexRowCenter,
    borderWidth: 0.5,
    borderRadius: BORDER_RADIUSES.button,
    borderColor: COLORS.whiteOpacity50,
    backgroundColor: COLORS.whiteOpacity50,
  },
  tab: {
    minWidth: '33.3%',
    flexDirection: 'row',
    justifyContent: 'center',
    borderLeftWidth: 0.5,
    borderRadius: 0.5,
    borderLeftColor: COLORS.gray,
  },
  activeTab: {
    paddingVertical: 2,
    borderRadius: BORDER_RADIUSES.button,
    backgroundColor: COLORS.black,
  },
  firstTab: {
    borderLeftWidth: 0,
    borderLeftColor: COLORS.whiteOpacity50,
  },
  text: {
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: COLORS.black,
  },
  activeText: {
    color: COLORS.white,
  },
  separator: {
    backgroundColor: COLORS.gray,
  },
});
