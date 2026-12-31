import { StyleSheet } from 'react-native';

import { ICON_SIZE_XXS } from '../../../assets/images';
import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../../constants/theme';
import { globalStyle } from '../../styles/style';

export const styles = StyleSheet.create({
  header: {
    height: 149,
    justifyContent: 'center',
  },
  ordersField: {
    ...globalStyle.flexRowCenter,
    justifyContent: 'space-between',
    marginBottom: OFFSETS.xs,
  },
  title: {
    fontWeight: '600',
    fontSize: FONT_SIZES.l,
    lineHeight: 41,
    letterSpacing: -0.378,
    color: COLORS.black,
  },
  settingIcon: {
    ...globalStyle.icon,
    marginRight: OFFSETS.l,
  },
  searchField: {
    height: 38,
    ...globalStyle.flexRowCenter,
    justifyContent: 'space-between',
    paddingHorizontal: OFFSETS.xs,
    backgroundColor: COLORS.whiteOpacity50,
    borderRadius: BORDER_RADIUSES.card,
  },
  searchIcon: {
    width: ICON_SIZE_XXS,
    height: ICON_SIZE_XXS,
    marginRight: OFFSETS.xxs,
  },
  searchTitle: {
    fontWeight: '400',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.408,
    color: COLORS.gray,
  },
});
