import { Platform, StyleSheet } from 'react-native';

import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../../constants/theme';
import { globalStyle } from '../../styles/style';

export const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
  },
  empty: {
    alignItems: 'center',
    marginTop: 128,
  },
  logo: {
    width: 81.5,
    height: 81.08,
    marginBottom: 22,
  },
  mainText: {
    fontWeight: 'normal',
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    letterSpacing: -0.5,
    color: COLORS.gray,
  },
  containerTab: {
    width: '100%',
    justifyContent: 'center',
    marginTop: Platform.OS === 'ios' ? 10 : -18,
    marginBottom: OFFSETS.m,
  },
  listTab: {
    height: 30,
    ...globalStyle.flexRowCenter,
    borderWidth: 0.5,
    borderRadius: BORDER_RADIUSES.button,
    borderColor: COLORS.whiteOpacity50,
    backgroundColor: COLORS.whiteOpacity50,
  },
  textTab: {
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: COLORS.black,
  },
  activeTextTab: {
    color: COLORS.white,
  },
  buttonTab: {
    minWidth: '33.3%',
    flexDirection: 'row',
    justifyContent: 'center',
    borderLeftWidth: 0.5,
    borderRadius: 0.5,
    borderLeftColor: COLORS.gray,
  },
  activeButtonTab: {
    paddingVertical: 2,
    borderRadius: BORDER_RADIUSES.button,
    backgroundColor: COLORS.black,
  },
  separatorButton: {
    backgroundColor: COLORS.gray,
  },
  noSeparator: {
    borderLeftWidth: 0,
    borderLeftColor: COLORS.whiteOpacity50,
  },
});
