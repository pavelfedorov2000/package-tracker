import { StyleSheet } from 'react-native';

import { COLORS, FONT_SIZES } from '../../constants/theme';

export const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: COLORS.blackOpacity50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    width: 358,
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 30,
    borderRadius: 20,
    elevation: 20,
  },
  items: {
    alignItems: 'center',
  },
  header: {
    width: '100%',
    height: 40,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  closeIcon: {
    width: 30,
    height: 30,
  },
  stars: {
    alignItems: 'center',
  },
  text: {
    fontWeight: '600',
    textAlign: 'center',
    fontSize: FONT_SIZES.s,
    color: COLORS.black,
  },
});
