import { StyleSheet } from 'react-native';

import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../../constants/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    padding: OFFSETS.m,
    borderRadius: BORDER_RADIUSES.card,
    marginBottom: OFFSETS.m,

    alignItems: 'flex-start',
  },
  cardContainerRow: {
    width: '100%',
    flexDirection: 'row',
    paddingRight: OFFSETS.s,
  },
  cardTop: {
    marginBottom: OFFSETS.s,
    flex: 1,
    flexDirection: 'column',
    paddingRight: 3,
  },
  number: {
    marginBottom: OFFSETS.s,
    paddingRight: OFFSETS.s,
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    fontWeight: 'bold',
    letterSpacing: -0.05,
    color: COLORS.black,
  },
  carrierTitle: {
    paddingRight: OFFSETS.s,
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.black,
  },
  arrowContainer: {
    marginLeft: 'auto',
    marginTop: 'auto',
    marginBottom: 10,
  },
});
