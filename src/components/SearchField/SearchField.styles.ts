import { StyleSheet } from 'react-native';

import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../../constants/theme';
import { globalStyle } from '../../styles/style';

export const styles = StyleSheet.create({
  searchField: {
    height: 38,
    ...globalStyle.flexRowCenter,
    justifyContent: 'space-between',
    backgroundColor: COLORS.whiteOpacity50,
    borderRadius: BORDER_RADIUSES.card,
  },
  searchIconWrapper: {
    ...globalStyle.absoluteFull,
    left: 0,
    paddingLeft: OFFSETS.xs,
    paddingRight: OFFSETS.xxs,
    justifyContent: 'center',
  },
  searchIcon: {
    width: 16,
    height: 16,
  },
  searchFieldInput: {
    outlineWidth: 0,
    height: 38,
    paddingLeft: 30,
    paddingRight: 38,
    flexGrow: 1,
    fontWeight: 'normal',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.408,
    color: COLORS.black,
  },
});
