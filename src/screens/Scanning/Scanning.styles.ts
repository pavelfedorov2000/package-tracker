import { StyleSheet } from 'react-native';

import { globalStyle } from '@shared/styles';

export const styles = StyleSheet.create({
  inner: {
    ...globalStyle.appBg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 30,
  },
  closeIcon: {
    width: '100%',
    height: '100%',
  },
});
