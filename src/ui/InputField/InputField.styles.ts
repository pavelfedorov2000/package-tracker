import { StyleSheet } from 'react-native';

import { COLORS, OFFSETS } from '../../constants/theme';
import { globalStyle } from '../../styles/style';

const inputStyles = {
  ...globalStyle.searchInput,
  flexGrow: 1,
  paddingVertical: OFFSETS.m,
  paddingLeft: OFFSETS.l,
  paddingRight: 48,
  height: 46,
};

export const styles = StyleSheet.create({
  input: {
    ...inputStyles,
  },
  focusedInput: {
    ...inputStyles,
    borderColor: COLORS.black,
  },
});
