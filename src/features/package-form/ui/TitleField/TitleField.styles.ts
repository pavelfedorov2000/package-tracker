import { StyleSheet } from 'react-native';

import { BORDER_RADIUSES, COLORS, OFFSETS } from '@shared/constants';

import { globalStyle } from '@shared/styles';

export const styles = StyleSheet.create({
  field: {
    position: 'relative',
    height: 46,
    ...globalStyle.flexRowCenter,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUSES.button,
    marginBottom: OFFSETS.l,
  },
});
