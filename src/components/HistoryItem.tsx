import { View, Image, Text, StyleSheet } from 'react-native';
import { IMAGES } from '../../assets/images';
import { globalStyle } from '../styles/style';
import { OFFSETS } from '../constants/theme';
import { PackageDetailsItem } from '../interfaces/PackageDetailsItem';
import { formatDate } from '../utils/formatDate';
import { formatTime } from '../utils/formatTime';

type Props = PackageDetailsItem;

export const HistoryItem = ({ message, trackingLocation, datetime }: Props) => {
  if (!datetime) return;

  return (
    <View style={styles.historyItem}>
      <Image style={styles.checkIcon} source={IMAGES.checkIconViolet} />
      <View>
        <Text style={globalStyle.cardTitle}>{message}</Text>
        {Boolean(trackingLocation.city || trackingLocation.coutry) && (
          <View style={globalStyle.flexRowCenter}>
            {Boolean(trackingLocation.city) && (
              <Text style={globalStyle.cardPlace}>{trackingLocation.city}</Text>
            )}
            {Boolean(trackingLocation.coutry) && (
              <Text style={globalStyle.cardPlace}>
                ,{trackingLocation.coutry}
              </Text>
            )}
          </View>
        )}
        <View style={globalStyle.flexRowCenter}>
          <Text style={globalStyle.date}>{formatDate(datetime)}</Text>
          <Text style={globalStyle.time}>{formatTime(datetime)}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  historyItem: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: OFFSETS.xs,
  },
  checkIcon: {
    ...globalStyle.icon,
    flexShrink: 0,
    marginRight: OFFSETS.s,
  },
});
