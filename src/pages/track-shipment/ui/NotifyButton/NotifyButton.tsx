import { Image, Pressable, Text, View } from 'react-native';

import { NOTIFY_BUTTON_TEXTS } from './constants';
import { TNotifyButtonProps } from './NotifyButton.props';

import { ImageBackground } from '@shared/ui';
import { BORDER_RADIUSES } from '@shared/constants';
import { IMAGES } from '@shared/assets';

import { styles } from './NotifyButton.styles';

export const NotifyButton = ({ onPressClose }: TNotifyButtonProps) => {
  return (
    <View style={styles.buttonWrapper}>
      <ImageBackground
        style={styles.button}
        source={IMAGES.buttonGradient}
        imageStyle={{ borderRadius: BORDER_RADIUSES.card }}
      >
        <View style={styles.textWrapper}>
          <Text style={styles.text}>{NOTIFY_BUTTON_TEXTS.notify}</Text>
        </View>
        <Pressable onPress={onPressClose} style={styles.close}>
          <Image style={styles.closeIcon} source={IMAGES.closeIcon} />
        </Pressable>
      </ImageBackground>
    </View>
  );
};
