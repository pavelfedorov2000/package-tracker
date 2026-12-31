import { StyleSheet } from 'react-native';

import { ICON_SIZE } from '../../../assets/images';
import { COLORS, FONT_SIZES, OFFSETS } from '../../constants/theme';
import { globalStyle } from '../../styles/style';

export const styles = StyleSheet.create({
  title: {
    flexGrow: 1,
    paddingRight: OFFSETS.s,
    fontSize: FONT_SIZES.xxs,
    lineHeight: 18,
    fontWeight: '500',
    letterSpacing: -0.08,
    textTransform: 'uppercase',
    color: COLORS.gray,
  },
  accordionTop: {
    ...globalStyle.flexRowCenter,
    paddingBottom: 7,
  },
  historyExpanded: {
    flex: 1,
  },
  listWrapperExpanded: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  // Lets the last item scroll out from under the fade
  listContentFaded: {
    paddingBottom: 40,
  },
  listOpacity: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    width: '100%',
    height: 60,
    pointerEvents: 'none',
  },
  line: {
    position: 'absolute',
    top: OFFSETS.xs + ICON_SIZE - 3,
    bottom: -OFFSETS.xs - 3,
    left: ICON_SIZE / 2 - 1,
    width: 2,
    zIndex: 1,
    backgroundColor: COLORS.violet,
  },
});
