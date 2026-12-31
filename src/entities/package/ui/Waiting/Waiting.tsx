import { Image, Text, View } from 'react-native';

import { PACKAGE_TEXTS } from '../../model';

import { IMAGES } from '@shared/assets';

import { styles } from './Waiting.styles';

export const Waiting = () => {
  return (
    <View style={styles.waiting}>
      <Image style={styles.waitingIcon} source={IMAGES.hourglass} />
      <Text style={styles.waitingText}>{PACKAGE_TEXTS.waiting}</Text>
    </View>
  );
};
