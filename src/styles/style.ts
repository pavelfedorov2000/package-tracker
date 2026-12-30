import { StyleSheet } from 'react-native';
import {
  ARROW_ICON_WIDTH,
  CLOSE_ICON_SIZE,
  ICON_SIZE,
  ICON_SIZE_XXS,
} from '../../assets/images';
import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../constants/theme';

export const globalStyle = StyleSheet.create({
  screen: {
    flex: 1,
  },
  appContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  appBg: {
    flex: 1,
    paddingHorizontal: OFFSETS.l,
  },
  icon: {
    width: ICON_SIZE,
    height: ICON_SIZE,
  },
  smallIcon: {
    width: ICON_SIZE_XXS,
    height: ICON_SIZE_XXS,
  },
  arrowIcon: {
    width: ARROW_ICON_WIDTH,
    height: ICON_SIZE,
  },
  closeIcon: {
    position: 'absolute',
    top: 46,
    right: OFFSETS.l,
    width: CLOSE_ICON_SIZE,
    height: CLOSE_ICON_SIZE,
  },
  searchInput: {
    outlineWidth: 0,
    borderRadius: BORDER_RADIUSES.button,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: COLORS.white,
  },
  flexRowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flexColumnStart: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  absoluteFull: {
    position: 'absolute',
    top: 0,
    bottom: 0,
  },
  carrierLogo: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    marginRight: OFFSETS.s,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUSES.card,
    paddingVertical: OFFSETS.xs,
    paddingHorizontal: OFFSETS.m,
  },
  cardTitle: {
    fontWeight: '500',
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    letterSpacing: -0.5,
    color: COLORS.black,
    marginBottom: OFFSETS.xxxs,
  },
  cardPlace: {
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: COLORS.black,
    marginBottom: OFFSETS.xxxs,
  },
  date: {
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: COLORS.gray,
    marginRight: OFFSETS.xs,
  },
  time: {
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: COLORS.gray,
  },
  buttonGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    borderRadius: BORDER_RADIUSES.card,
  },
  buttonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.408,
  },
  modalButton: {
    height: 60,
    paddingHorizontal: OFFSETS.l,
  },
  flash: {
    alignSelf: 'center',
    justifyContent: 'center',
    paddingVertical: OFFSETS.xxs,
    paddingHorizontal: OFFSETS.xl,
    borderRadius: BORDER_RADIUSES.tooltip,
  },
  notifyButton: {
    height: 86,
  },
  updateCard: {
    height: 134,
  },
});
