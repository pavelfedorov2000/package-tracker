import { Image, Pressable, Text, View } from 'react-native';

import { TShipmentCardProps } from './ShipmentCard.props';

import { CopyButton } from '@shared/ui';
import { openLink } from '@shared/lib';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './ShipmentCard.styles';

export const ShipmentCard = ({
  trackingCode,
  carrier,
  logo,
  siteUrl,
}: TShipmentCardProps) => {
  const handlePressLink = () => {
    if (siteUrl) {
      openLink(siteUrl);
    }
  };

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
