import {
    View,
    Image,
    Text,
    StyleSheet
} from 'react-native';
import { IMAGES } from '../../assets/images';
import { COLORS, FONT_SIZES, OFFSETS } from '../constants/theme';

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
        marginBottom: OFFSETS.m
    },
    waitingText: {
        fontSize: FONT_SIZES.s,
        lineHeight: 20,
        letterSpacing: -0.5,
        color: COLORS.gray
    }
});