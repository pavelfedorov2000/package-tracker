import { Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { ImageBackground } from './ImageBackground';
import { IMAGES } from '../../assets/images';
import { BORDER_RADIUSES, COLORS, FONT_SIZES, OFFSETS } from '../constants/theme';
import { globalStyle } from '../styles/style';

export interface Props {
    onPress: () => void;
    title: string;
    image: string;
}

export const GradientButton = ({ onPress, title }: Props) => {
    return (
        <ImageBackground style={styles.buttonBanner} source={IMAGES.buttonBanner} imageStyle={{ borderRadius: BORDER_RADIUSES.card }}>
            <TouchableOpacity style={styles.unlockButton} onPress={onPress}>
                <Image style={styles.unlockIcon} source={IMAGES.unlockIcon} />
                <Text style={styles.unlockText}>{title}</Text>
            </TouchableOpacity>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    buttonBanner: {
        justifyContent: 'center',
        height: 52,
        marginBottom: OFFSETS.l,
    },
    unlockButton: {
        ...globalStyle.flexRowCenter,
        justifyContent: 'center',
        borderRadius: BORDER_RADIUSES.card,
    },
    unlockIcon: {
        width: 20,
        height: 20,
        marginRight: OFFSETS.s,
    },
    unlockText: {
        fontWeight: '600',
        fontSize: FONT_SIZES.s,
        lineHeight: 20,
        letterSpacing: -0.5,
        color: COLORS.black,
    },
});
