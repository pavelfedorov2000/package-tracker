import { ActivityIndicator, Text, View } from 'react-native';

import { SPINNER_TEXTS } from './constants';

import { styles } from './Spinner.styles';

export const Spinner = () => {
  return (
    <View style={styles.loading}>
      <ActivityIndicator size='large' />
      <Text style={styles.loadingText}>{SPINNER_TEXTS.loading}</Text>
    </View>
  );
};
