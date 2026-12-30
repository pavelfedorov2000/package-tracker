import { StyleSheet } from 'react-native';
import { globalStyle } from '../../styles/style';
import { BORDER_RADIUSES, COLORS, OFFSETS } from '../../constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  main: {
    flex: 1,
    marginTop: OFFSETS.xs,
  },
  field: {
    position: 'relative',
    height: 46,
    ...globalStyle.flexRowCenter,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUSES.button,
    marginBottom: OFFSETS.l,
  },
  carrierIcon: {
    ...globalStyle.icon,
    marginRight: OFFSETS.s,
    marginLeft: OFFSETS.m,
  },
  textField: {
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.black,
    paddingLeft: OFFSETS.s,
    paddingRight: 40,
  },
  iconButton: {
    ...globalStyle.absoluteFull,
    right: 0,
    justifyContent: 'center',
    paddingHorizontal: OFFSETS.m,
  },
});
