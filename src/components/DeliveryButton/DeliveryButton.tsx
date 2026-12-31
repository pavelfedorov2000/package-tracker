import { Image, Pressable, Text, View } from 'react-native';

import { IMAGES } from '../../../assets/images';
import { BORDER_RADIUSES, COLORS } from '../../constants/theme';
import { globalStyle } from '../../styles/style';
import { ImageBackground } from '../../ui/ImageBackground';

import { styles } from './DeliveryButton.styles';

interface Props {
  delivered: boolean;
  onPress: () => void;
}

const DELIVERY_BUTTON_TEXTS = {
  markDelivered: 'Mark as delivered',
  delivered: 'Delivered',
} as const;

export const DeliveryButton = ({ delivered, onPress }: Props) => {
  return delivered ? (
    <ImageBackground
      style={styles.button}
      source={IMAGES.greenGradient}
      imageStyle={{ borderRadius: BORDER_RADIUSES.button }}
    >
      <Image style={styles.buttonIcon} source={IMAGES.checkIconBlack} />
      <Text style={{ ...styles.buttonText, color: COLORS.black }}>
        {DELIVERY_BUTTON_TEXTS.delivered}
      </Text>
    </ImageBackground>
  ) : (
    <Pressable onPress={onPress} style={styles.button}>
      <View style={globalStyle.buttonWrapper}>
        <Image style={styles.buttonIcon} source={IMAGES.checkIconGreen} />
        <Text style={{ ...styles.buttonText, color: COLORS.white }}>
          {DELIVERY_BUTTON_TEXTS.markDelivered}
        </Text>
      </View>
    </Pressable>
  );
};
