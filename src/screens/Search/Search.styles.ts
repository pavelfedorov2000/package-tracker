import { StyleSheet } from 'react-native';

import { ICON_SIZE_XXS } from '../../../assets/images';
import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../../constants/theme';

export const styles = StyleSheet.create({
  search: {
    flex: 1,
  },
  searchContainer: {
    flex: 1,
    marginTop: 70,
  },
  searchContainerRow: {
    flexDirection: 'row',
    marginBottom: OFFSETS.l,
  },
  searchField: {
    flexGrow: 1,
    height: 38,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: OFFSETS.xs,
    paddingVertical: 7,
    backgroundColor: COLORS.whiteOpacity50,
    borderRadius: BORDER_RADIUSES.card,
  },
  searchIcon: {
    width: ICON_SIZE_XXS,
    height: ICON_SIZE_XXS,
    marginRight: OFFSETS.xxs,
  },
  searchSubTitle: {
    paddingLeft: 14,
    paddingVertical: OFFSETS.xs,
    fontWeight: 'normal',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.408,
    color: COLORS.violet,
  },
  searchTitle: {
    fontWeight: 'normal',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.408,
    color: COLORS.gray,
  },
  packagesList: {
    flex: 1,
  },
  errorContainer: {
    alignItems: 'center',
    marginTop: 176,
  },
  error: {
    paddingHorizontal: OFFSETS.l,
    paddingVertical: OFFSETS.xs,
    fontWeight: 'normal',
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    letterSpacing: -0.5,
    color: COLORS.gray,
  },
});
