import { StyleSheet } from 'react-native';
import { COLORS, FONT_SIZES, OFFSETS } from '../../constants/theme';

export const styles = StyleSheet.create({
  ratingBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: OFFSETS.s,
    marginBottom: 20,
  },
  starImage: {
    height: 40,
    width: 40,
    resizeMode: 'cover',
  },
  buttonBanner: {
    marginTop: 20,
    width: 300,
    height: 'auto',
    borderRadius: 20,
  },
  button: {
    paddingVertical: OFFSETS.s,
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: '600',
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.5,
    color: COLORS.black,
  },
});
