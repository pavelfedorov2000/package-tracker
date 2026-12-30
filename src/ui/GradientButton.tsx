import { Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { ImageBackground } from './ImageBackground';
import { IMAGES } from '../../assets/images';
import { FontSizeValue } from '../enum/theme/fontSize';
import { Colors } from '../enum/theme/color';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Offsets } from '../enum/theme/offset';
import { globalStyle } from '../styles/style';

export interface Props {
    onPress: () => void;
    title: string;
    image: string;
}

export const GradientButton = ({ onPress, title }: Props) => {
    return (
        <ImageBackground style={styles.buttonBanner} source={IMAGES.buttonBanner} imageStyle={{ borderRadius: BorderRadiuses.Card }}>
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
        marginBottom: Offsets.L,
    },
    unlockButton: {
        ...globalStyle.flexRowCenter,
        justifyContent: 'center',
        borderRadius: BorderRadiuses.Card,
    },
    unlockIcon: {
        width: 20,
        height: 20,
        marginRight: Offsets.S,
    },
    unlockText: {
        fontWeight: '600',
        fontSize: FontSizeValue.S,
        lineHeight: 20,
        letterSpacing: -0.5,
        color: Colors.BLACK,
    },
});
