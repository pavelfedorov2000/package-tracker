import { StyleSheet } from 'react-native';
import { globalStyle } from '../../styles/style';
import { OFFSETS } from '../../constants/theme';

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
