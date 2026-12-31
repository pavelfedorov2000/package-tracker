import { StyleSheet } from 'react-native';

import { OFFSETS } from '@shared/constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  main: {
    flex: 1,
    marginTop: OFFSETS.xxxs,
  },
  list: {
    paddingTop: OFFSETS.m,
  },
});
