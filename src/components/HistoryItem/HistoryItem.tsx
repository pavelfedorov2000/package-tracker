import { Image, Text, View } from 'react-native';

import { PackageDetailsItem } from '../../interfaces/PackageDetailsItem';

import { formatDate, formatTime } from '@shared/lib';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './HistoryItem.styles';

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
