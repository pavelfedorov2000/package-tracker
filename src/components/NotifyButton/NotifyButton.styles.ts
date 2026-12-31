import { StyleSheet } from 'react-native';

import { ARROW_ICON_WIDTH } from '../../../assets/images';
import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../../constants/theme';
import { globalStyle } from '../../styles/style';

export const styles = StyleSheet.create({
  buttonWrapper: {
    ...globalStyle.notifyButton,
    marginTop: 'auto',
    paddingBottom: 34,
  },
  button: {
    ...globalStyle.flexRowCenter,
    height: 52,
    paddingLeft: OFFSETS.xl,
    paddingRight: OFFSETS.m,
    borderRadius: BORDER_RADIUSES.card,
  },
  textWrapper: {
    flexGrow: 1,
  },
  text: {
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    fontWeight: '500',
    letterSpacing: -0.5,
    color: COLORS.black,
  },
  close: {
    marginLeft: OFFSETS.s,
  },
  closeIcon: {
    width: ARROW_ICON_WIDTH,
    height: ARROW_ICON_WIDTH,
  },
});
