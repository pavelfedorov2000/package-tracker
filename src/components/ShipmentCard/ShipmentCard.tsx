import { useCallback } from 'react';
import { Image, Linking, Pressable, Text, View } from 'react-native';

import { IMAGES } from '../../../assets/images';
import { ERROR_MESSAGES } from '../../constants/errorMessages';
import { globalStyle } from '../../styles/style';
import { showErrorMessage } from '../../utils/showErrorMessage';
import { CopyButton } from '../CopyButton';

import { styles } from './ShipmentCard.styles';

interface Props {
  trackingCode: string;
  carrier?: string;
  logo?: string;
  siteUrl?: string;
}

export const ShipmentCard = ({
  trackingCode,
  carrier,
  logo,
  siteUrl,
}: Props) => {
  const handlePressLink = useCallback(async () => {
    if (!siteUrl) return;

    const supported = await Linking.canOpenURL(siteUrl);

    if (supported) {
      await Linking.openURL(siteUrl);
    } else {
      showErrorMessage(ERROR_MESSAGES.openLink);
    }
  }, [siteUrl]);

  return (
    <View style={styles.card}>
      <View style={styles.cardContainerRow}>
        <View style={styles.cardTop}>
          <Text style={styles.number}>{trackingCode}</Text>
          <Pressable
            onPress={handlePressLink}
            style={globalStyle.flexRowCenter}
          >
            <Image style={globalStyle.carrierLogo} source={{ uri: logo }} />
            <Text style={styles.carrierTitle}>{carrier}</Text>
          </Pressable>
        </View>
        <View>
          <CopyButton code={trackingCode} />
          <Pressable onPress={handlePressLink} style={styles.arrowContainer}>
            <Image style={globalStyle.arrowIcon} source={IMAGES.nextIcon} />
          </Pressable>
        </View>
      </View>
    </View>
  );
};
