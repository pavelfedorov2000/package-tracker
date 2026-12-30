import {
    View,
    Text,
    StyleSheet,
} from 'react-native';
import { ImageBackground } from '../ui/ImageBackground';
import { IMAGES } from '../../assets/images';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { PackageUpdate } from '../interfaces/PackageUpdate';
import { globalStyle } from '../styles/style';
import { formatDate } from '../utils/formatDate';
import { formatTime } from '../utils/formatTime';

export const UpdateCard = ({ message, trackingLocation, datetime }: PackageUpdate) => {
    const [date, time] = datetime.split('T');

    return (
        <ImageBackground source={IMAGES.cardGradient} style={styles.card} imageStyle={{ borderRadius: BorderRadiuses.Card }}>
            <Text style={globalStyle.cardTitle}>{message}</Text>
            {trackingLocation.city || trackingLocation.coutry ?
                <View style={globalStyle.flexRowCenter}>
                    {trackingLocation.city ? <Text style={globalStyle.cardPlace}>{trackingLocation.city}</Text> : null}
                    {trackingLocation.coutry ? <Text style={globalStyle.cardPlace}>, {trackingLocation.coutry}</Text> : null}
                </View>
                : null
            }
            <View style={globalStyle.flexRowCenter}>
                <Text style={globalStyle.date}>
                    {formatDate(date).join(' ')}
                </Text>
                <Text style={globalStyle.time}>
                    {formatTime(time)}
                </Text>
            </View>
        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    card: {
        position: 'relative',
        ...globalStyle.card,
        marginBottom: 19,
    },
});