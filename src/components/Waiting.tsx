import {
    View,
    Image,
    Text,
    StyleSheet
} from 'react-native';
import { IMAGES } from '../../assets/images';
import { Colors } from '../enum/theme/color';
import { Offsets } from '../enum/theme/offset';
import { FontSizeValue } from '../enum/theme/fontSize';

export const Waiting = () => {
    return (
        <View style={styles.waiting}>
            <Image style={styles.waitingIcon} source={IMAGES.hourglass} />
            <Text style={styles.waitingText}>We are waiting for updates from the carrier</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    waiting: {
        alignItems: 'center',
        textAlign: 'center',
        marginTop: 70
    },
    waitingIcon: {
        width: 56,
        height: 56,
        marginBottom: Offsets.M
    },
    waitingText: {
        fontSize: FontSizeValue.S,
        lineHeight: 20,
        letterSpacing: -0.5,
        color: Colors.GRAY
    }
});