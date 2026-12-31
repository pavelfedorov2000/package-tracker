import { Image, Pressable, Text, View } from 'react-native';

import { IMAGES } from '../../../assets/images';
import { BORDER_RADIUSES } from '../../constants/theme';
import { ImageBackground } from '../../ui/ImageBackground';

import { styles } from './NotifyButton.styles';

interface Props {
  onPressClose: () => void;
}

export const NotifyButton = ({ onPressClose }: Props) => {
  return (
    <View style={styles.buttonWrapper}>
      <ImageBackground
        style={styles.button}
        source={IMAGES.buttonGradient}
        imageStyle={{ borderRadius: BORDER_RADIUSES.card }}
      >
        <View style={styles.textWrapper}>
          <Text style={styles.text}>
            Notify me when shipment has any updates
          </Text>
        </View>
        <Pressable onPress={onPressClose} style={styles.close}>
          <Image style={styles.closeIcon} source={IMAGES.closeIcon} />
        </Pressable>
      </ImageBackground>
    </View>
  );
};
