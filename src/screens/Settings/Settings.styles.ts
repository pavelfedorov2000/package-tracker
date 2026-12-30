import { StyleSheet } from 'react-native';
import { ICON_SIZE } from '../../../assets/images';
import { COLORS, FONT_SIZES, OFFSETS } from '../../constants/theme';
import { globalStyle } from '../../styles/style';

export const styles = StyleSheet.create({
  settings: {
    flex: 1,
  },
  settingsContainer: {
    flex: 1,
  },
  settingsHeader: {
    ...globalStyle.flexRowCenter,
    justifyContent: 'space-between',
    marginBottom: OFFSETS.l,
  },
  backIcon: {
    width: 18,
    height: ICON_SIZE,
  },
  settingsTitle: {
    fontWeight: '600',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.41,
    color: COLORS.black,
  },
  settingsInput: {
    height: 'auto',
    paddingVertical: OFFSETS.m,
    ...globalStyle.flexRowCenter,
    borderBottomWidth: 0.5,
    borderColor: COLORS.blackOpacity40,
    marginBottom: OFFSETS.m,
  },
  settingsInputIcon: {
    width: 20,
    height: 20,
    marginRight: OFFSETS.m,
  },
  settingsText: {
    fontWeight: '400',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.41,
    color: COLORS.black,
  },
  nextIconContainer: {
    marginLeft: 'auto',
  },
  nextIcon: {
    width: 8,
    height: 24,
  },
  switchTextOff: {
    fontWeight: '400',
    fontSize: FONT_SIZES.xxs,
    color: COLORS.black,
    marginLeft: -30,
  },
  switchTextOffTransparent: {
    color: 'transparent',
  },
  switchTextOn: {
    fontWeight: '400',
    fontSize: FONT_SIZES.xxs,
    color: COLORS.black,
    marginRight: -30,
  },
  switchContainer: {
    marginLeft: 'auto',
    marginRight: OFFSETS.s,
    ...globalStyle.flexRowCenter,
  },
  switchTrack: {
    width: 80,
    height: 30,
    borderRadius: 25,
    backgroundColor: COLORS.whiteOpacity70,
    ...globalStyle.flexRowCenter,
  },
  trackOn: {
    justifyContent: 'flex-end',
  },
  trackOff: {
    justifyContent: 'flex-start',
  },
  switcThumb: {
    width: 38,
    height: 26,
    color: COLORS.gray,
    borderRadius: 25,
    elevation: 8,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },
  thumbOn: {
    justifyContent: 'flex-start',
    backgroundColor: COLORS.violet,
  },
  thumbOff: {
    justifyContent: 'flex-end',
    backgroundColor: COLORS.gray,
  },
});
