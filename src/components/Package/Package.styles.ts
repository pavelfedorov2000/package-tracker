import { StyleSheet } from 'react-native';

import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
  SHADOWS,
} from '../../constants/theme';

export const styles = StyleSheet.create({
  package: {
    alignItems: 'flex-start',
    padding: OFFSETS.m,
    minHeight: 88,
    backgroundColor: COLORS.whiteOpacity70,
    boxShadow: SHADOWS.default,
    borderRadius: BORDER_RADIUSES.card,
    marginBottom: OFFSETS.m,
  },
  packageContainerRow: {
    width: '100%',
    flexDirection: 'row',
    paddingRight: OFFSETS.s,
  },
  packageIcon: {
    width: 38,
    height: 38,
    borderRadius: BORDER_RADIUSES.card,
    marginRight: OFFSETS.s,
  },
  packageDetails: {
    flex: 1,
    flexDirection: 'column',
    paddingRight: 3,
  },
  packageTitle: {
    fontWeight: '600',
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    letterSpacing: -0.5,
    color: COLORS.black,
    marginBottom: OFFSETS.xxxs,
  },
  packageNumber: {
    fontWeight: '400',
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: COLORS.gray,
    marginBottom: OFFSETS.xxxs,
  },
  packageCarrier: {
    fontWeight: '400',
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: COLORS.gray,
  },
  statusContainer: {
    backgroundColor: COLORS.grayOpacity10,
    borderRadius: BORDER_RADIUSES.card,
    paddingVertical: 4,
    paddingHorizontal: OFFSETS.s,
    marginTop: OFFSETS.xxs,
  },
  status: {
    fontWeight: '400',
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: COLORS.gray,
  },
  time: {
    marginLeft: 'auto',
    fontWeight: '400',
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: COLORS.gray,
  },
});
