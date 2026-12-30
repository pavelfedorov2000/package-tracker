import {
    View,
    Image,
    Text,
    StyleSheet
} from 'react-native';
import { IMAGES } from '../../assets/images';
import { globalStyle } from '../styles/style';
import { Offsets } from '../enum/theme/offset';
import { PackageDetailsItem } from '../interfaces/PackageDetailsItem';
import { formatDate } from '../utils/formatDate';
import { formatTime } from '../utils/formatTime';

type Props = PackageDetailsItem;

export const HistoryItem = ({ message, trackingLocation, datetime }: Props) => {
    if (!datetime) return;
    const [date, time] = datetime.split('T');

    return (
        <View style={styles.historyItem}>
            <Image style={styles.checkIcon} source={IMAGES.checkIconViolet} />
            <View>
                <Text style={globalStyle.cardTitle}>{message}</Text>
                {trackingLocation.city || trackingLocation.coutry ?
                    <View style={globalStyle.flexRowCenter}>
                        {trackingLocation.city ? <Text style={globalStyle.cardPlace}>{trackingLocation.city}</Text> : null}
                        {trackingLocation.coutry ? <Text style={globalStyle.cardPlace}>,{trackingLocation.coutry}</Text> : null}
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
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    historyItem: {
        position: 'relative',
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingVertical: Offsets.XS
    },
    checkIcon: {
        ...globalStyle.icon,
        flexShrink: 0,
        marginRight: Offsets.S
    },
});