import { Image, Text, View } from 'react-native';

import { IMAGES } from '../../../assets/images';

import { styles } from './Waiting.styles';

export const Waiting = () => {
  return (
    <View style={styles.waiting}>
      <Image style={styles.waitingIcon} source={IMAGES.hourglass} />
      <Text style={styles.waitingText}>
        We are waiting for updates from the carrier
      </Text>
    </View>
  );
};
