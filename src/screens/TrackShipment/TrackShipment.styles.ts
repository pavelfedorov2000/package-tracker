import { StyleSheet } from 'react-native';

import { COLORS, OFFSETS } from '../../constants/theme';
import { globalStyle } from '../../styles/style';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingBottom: OFFSETS.s,
  },
  main: {
    flex: 1,
    marginTop: OFFSETS.xs,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: 0.35,
    color: COLORS.black,
    marginBottom: OFFSETS.xs,
  },
  card: {
    ...globalStyle.card,
    paddingBottom: OFFSETS.m,
  },
  cardExpanded: {
    flex: 1,
  },
  cardTop: {
    ...globalStyle.flexRowCenter,
    paddingBottom: 9,
  },
  cardTitle: {
    flexGrow: 1,
    paddingRight: OFFSETS.s,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
    letterSpacing: -0.08,
    textTransform: 'uppercase',
    color: COLORS.gray,
  },
});
