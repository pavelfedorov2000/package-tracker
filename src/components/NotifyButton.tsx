import {
    View,
    Pressable,
    Image,
    Text,
    StyleSheet
} from 'react-native';
import { ImageBackground } from '../ui/ImageBackground';
import { ARROW_ICON_WIDTH, IMAGES } from '../../assets/images';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Colors } from '../enum/theme/color';
import { FontSizeValue } from '../enum/theme/fontSize';
import { Offsets } from '../enum/theme/offset';
import { globalStyle } from '../styles/style';

interface Props {
    onPressClose: () => void
}

export const NotifyButton = ({ onPressClose }: Props) => {
    return (
        <View style={styles.buttonWrapper}>
            <ImageBackground style={styles.button} source={IMAGES.buttonGradient} imageStyle={{ borderRadius: BorderRadiuses.Card }}>
                <View style={styles.textWrapper}>
                    <Text style={styles.text}>Notify me when shipment has any updates</Text>
                </View>
                <Pressable onPress={onPressClose} style={styles.close}>
                    <Image style={styles.closeIcon} source={IMAGES.closeIcon} />
                </Pressable>
            </ImageBackground>
        </View>
    )
}

const styles = StyleSheet.create({
    buttonWrapper: {
        ...globalStyle.notifyButton,
        marginTop: 'auto',
        paddingBottom: 34,
    },
    button: {
        ...globalStyle.flexRowCenter,
        height: 52,
        paddingLeft: Offsets.XL,
        paddingRight: Offsets.M,
        borderRadius: BorderRadiuses.Card,
    },
    textWrapper: {
        flexGrow: 1,
    },
    text: {
        fontSize: FontSizeValue.S,
        lineHeight: 20,
        fontWeight: '500',
        letterSpacing: -0.5,
        color: Colors.BLACK
    },
    close: {
        marginLeft: Offsets.S
    },
    closeIcon: {
        width: ARROW_ICON_WIDTH,
        height: ARROW_ICON_WIDTH
    }
});
