import { ActivityIndicator, Text, View } from 'react-native';

import { styles } from './Spinner.styles';

export const Spinner = () => {
  return (
    <View style={styles.loading}>
      <ActivityIndicator size='large' />
      <Text style={styles.loadingText}>Loading...</Text>
    </View>
  );
};
