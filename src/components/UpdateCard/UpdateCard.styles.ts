import { StyleSheet } from 'react-native';

import { globalStyle } from '../../styles/style';

export const styles = StyleSheet.create({
  card: {
    position: 'relative',
    ...globalStyle.card,
    marginBottom: 19,
  },
});
