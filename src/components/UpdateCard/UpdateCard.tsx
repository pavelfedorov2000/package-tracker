import { Text, View } from 'react-native';

import { IMAGES } from '../../../assets/images';
import { BORDER_RADIUSES } from '../../constants/theme';
import { PackageUpdate } from '../../interfaces/PackageUpdate';
import { globalStyle } from '../../styles/style';
import { ImageBackground } from '../../ui/ImageBackground';
import { formatDate } from '../../utils/formatDate';
import { formatTime } from '../../utils/formatTime';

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
