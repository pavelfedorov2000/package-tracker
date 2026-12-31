import { StyleSheet } from 'react-native';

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
});
