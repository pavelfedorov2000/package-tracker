import { StyleSheet } from 'react-native';

import { OFFSETS } from '@shared/constants';

export const styles = StyleSheet.create({
  ratingBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: OFFSETS.s,
    marginBottom: 20,
  },
  starImage: {
    height: 40,
    width: 40,
    resizeMode: 'cover',
  },
});
