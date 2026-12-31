import { Text, View } from 'react-native';

import { PackageUpdate } from '../../interfaces/PackageUpdate';

import { ImageBackground } from '@shared/ui';
import { formatDate, formatTime } from '@shared/lib';
import { BORDER_RADIUSES } from '@shared/constants';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './UpdateCard.styles';

export const UpdateCard = ({
  message,
  trackingLocation,
  datetime,
}: PackageUpdate) => {
  return (
    <ImageBackground
      source={IMAGES.cardGradient}
      style={styles.card}
      imageStyle={{ borderRadius: BORDER_RADIUSES.card }}
    >
      <Text style={globalStyle.cardTitle}>{message}</Text>
      {Boolean(trackingLocation.city || trackingLocation.coutry) && (
        <View style={globalStyle.flexRowCenter}>
          {Boolean(trackingLocation.city) && (
            <Text style={globalStyle.cardPlace}>{trackingLocation.city}</Text>
          )}
          {Boolean(trackingLocation.coutry) && (
            <Text style={globalStyle.cardPlace}>
              , {trackingLocation.coutry}
            </Text>
          )}
        </View>
      )}
      <View style={globalStyle.flexRowCenter}>
        <Text style={globalStyle.date}>{formatDate(datetime)}</Text>
        <Text style={globalStyle.time}>{formatTime(datetime)}</Text>
      </View>
    </ImageBackground>
  );
};
