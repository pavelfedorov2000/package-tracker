import { StyleSheet } from 'react-native';

import { COLORS, OFFSETS } from '@shared/constants';

import { globalStyle } from '@shared/styles';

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
