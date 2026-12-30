import {
  View,
  Pressable,
  Image,
  Text,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';
import { useCallback } from 'react';
import { CopyButton } from '../components/CopyButton';
import { IMAGES } from '../../assets/images';
import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../constants/theme';
import { globalStyle } from '../styles/style';

interface Props {
  trackingCode?: string;
  carrier?: string;
  logo?: string;
  siteUrl: string;
}

export const ShipmentCard = ({
  trackingCode,
  carrier,
  logo,
  siteUrl,
}: Props) => {
  const handlePressLink = useCallback(async () => {
    const supported = await Linking.canOpenURL(siteUrl);

    if (supported) {
      await Linking.openURL(siteUrl);
    } else {
      Alert.alert(`Don't know how to open this URL: ${siteUrl}`);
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
          <CopyButton style={styles.copyIcon} code={trackingCode} />
          <Pressable onPress={handlePressLink} style={styles.arrowContainer}>
            <Image style={globalStyle.arrowIcon} source={IMAGES.nextIcon} />
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    padding: OFFSETS.m,
    borderRadius: BORDER_RADIUSES.card,
    marginBottom: OFFSETS.m,

    alignItems: 'flex-start',
  },
  cardContainerRow: {
    width: '100%',
    flexDirection: 'row',
    paddingRight: OFFSETS.s,
  },
  cardTop: {
    marginBottom: OFFSETS.s,
    flex: 1,
    flexDirection: 'column',
    paddingRight: 3,
  },
  number: {
    marginBottom: OFFSETS.s,
    paddingRight: OFFSETS.s,
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    fontWeight: 'bold',
    letterSpacing: -0.05,
    color: COLORS.black,
  },
  carrierTitle: {
    paddingRight: OFFSETS.s,
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.black,
  },
  copyIcon: {
    marginLeft: 'auto',
  },
  arrowContainer: {
    marginLeft: 'auto',
    marginTop: 'auto',
    marginBottom: 10,
  },
});
