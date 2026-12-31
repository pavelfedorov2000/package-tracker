import { StyleSheet } from 'react-native';

import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../../constants/theme';

export const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: COLORS.blackOpacity50,
    alignItems: 'center',
  },
  modal: {
    width: 270,
    marginTop: 240,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUSES.alert,
  },
  textView: {
    alignItems: 'center',
    padding: OFFSETS.l,
  },
  title: {
    fontWeight: '600',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.41,
    color: COLORS.black,
  },
  subTitle: {
    fontWeight: '400',
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
  },
  buttonView: {
    width: '100%',
    flexDirection: 'row',
  },
  actionButton: {
    flex: 1,
    paddingVertical: 11,
    alignItems: 'center',
    borderTopWidth: 0.5,
    borderTopColor: COLORS.grayLight,
    borderLeftWidth: 0.5,
    borderLeftColor: COLORS.grayLight,
    borderBottomRightRadius: 14,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 11,
    alignItems: 'center',
    fontWeight: '400',
    borderTopWidth: 0.5,
    borderTopColor: COLORS.grayLight,
    borderBottomLeftRadius: BORDER_RADIUSES.alert,
  },
  buttonText: {
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.41,
    color: COLORS.violet,
  },
  actionButtonText: {
    fontWeight: '600',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.41,
    color: COLORS.violet,
  },
});
