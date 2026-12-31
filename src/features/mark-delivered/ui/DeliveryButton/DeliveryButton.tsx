import { Image, Pressable, Text, View } from 'react-native';

import { TDeliveryButtonProps } from './DeliveryButton.props';

import { ImageBackground } from '@shared/ui';
import { BORDER_RADIUSES, COLORS } from '@shared/constants';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './DeliveryButton.styles';

const DELIVERY_BUTTON_TEXTS = {
  markDelivered: 'Mark as delivered',
  delivered: 'Delivered',
} as const;

export const DeliveryButton = ({
  isDelivered,
  onPress,
}: TDeliveryButtonProps) => {
  return isDelivered ? (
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
