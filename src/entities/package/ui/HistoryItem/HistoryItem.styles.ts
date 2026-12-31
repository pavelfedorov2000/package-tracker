import { StyleSheet } from 'react-native';

import { OFFSETS } from '@shared/constants';

import { globalStyle } from '@shared/styles';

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
