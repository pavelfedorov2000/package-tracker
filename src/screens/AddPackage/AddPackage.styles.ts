import { StyleSheet } from 'react-native';
import { globalStyle } from '../../styles/style';
import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../../constants/theme';

const addButtonStyles = {
  backgroundColor: COLORS.black,
  borderRadius: BORDER_RADIUSES.button,
  padding: OFFSETS.m,
  marginTop: OFFSETS.xs,
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  main: {
    flex: 1,
    marginTop: OFFSETS.xs,
  },
  addButtonEnabled: {
    ...addButtonStyles,
    opacity: 1,
  },
  addButtonDisabled: {
    ...addButtonStyles,
    opacity: 0.6,
  },
  addButtonText: {
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    color: COLORS.white,
    textAlign: 'center',
  },
  field: {
    position: 'relative',
    height: 46,
    ...globalStyle.flexRowCenter,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUSES.button,
    marginBottom: OFFSETS.l,
  },
  carrierIcon: {
    ...globalStyle.icon,
    marginRight: OFFSETS.s,
    marginLeft: OFFSETS.m,
  },
  textField: {
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.black,
    paddingLeft: OFFSETS.s,
    paddingRight: 40,
  },
  iconButton: {
    ...globalStyle.absoluteFull,
    right: 0,
    justifyContent: 'center',
    paddingHorizontal: OFFSETS.m,
  },
});
