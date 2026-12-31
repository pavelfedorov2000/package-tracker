import { StyleSheet } from 'react-native';

import { OFFSETS } from '../../constants/theme';
import { globalStyle } from '../../styles/style';

export const styles = StyleSheet.create({
  historyItem: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: OFFSETS.xs,
  },
  checkIcon: {
    ...globalStyle.icon,
    flexShrink: 0,
    marginRight: OFFSETS.s,
  },
});
