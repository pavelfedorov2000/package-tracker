import { StyleSheet } from 'react-native';

import { BORDER_RADIUSES, COLORS, OFFSETS } from '../../constants/theme';
import { globalStyle } from '../../styles/style';

export const styles = StyleSheet.create({
  card: {
    ...globalStyle.flexRowCenter,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUSES.button,
    paddingVertical: 11,
    paddingHorizontal: OFFSETS.m,
    marginBottom: OFFSETS.xs,
  },
  logo: {
    ...globalStyle.icon,
    marginRight: OFFSETS.s,
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.black,
  },
});
