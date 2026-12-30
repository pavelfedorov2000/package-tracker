import {
    View,
    Pressable,
    Image,
    Text,
    StyleSheet
} from 'react-native';
import { ImageBackground } from '../ui/ImageBackground';
import { IMAGES } from '../../assets/images';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Colors } from '../enum/theme/color';
import { Offsets } from '../enum/theme/offset';
import { globalStyle } from '../styles/style';

interface Props {
    delivered: boolean;
    onPress: () => void;
}

enum DeliveredText {
    MarkDelivered = 'Mark as delivered',
    Delivered = 'Delivered'
}

export const DeliveryButton = ({ delivered, onPress }: Props) => {
    return (
        (delivered ?
            <ImageBackground style={styles.button} source={IMAGES.greenGradient} imageStyle={{ borderRadius: BorderRadiuses.Button }}>
                <Image style={styles.buttonIcon} source={IMAGES.checkIconBlack} />
                <Text style={{ ...styles.buttonText, color: Colors.BLACK }}>
                    {DeliveredText.Delivered}
                </Text>
            </ImageBackground>
            :
            <Pressable onPress={onPress} style={styles.button}>
                <View style={globalStyle.buttonWrapper}>
                    <Image style={styles.buttonIcon} source={IMAGES.checkIconGreen} />
                    <Text style={{ ...styles.buttonText, color: Colors.WHITE }}>
                        {DeliveredText.MarkDelivered}
                    </Text>
                </View>
            </Pressable>
        )
    )
}

const styles = StyleSheet.create({
    button: {
        marginTop: Offsets.XS,
        padding: 11,
        ...globalStyle.flexRowCenter,
        justifyContent: 'center',
        backgroundColor: Colors.BLACK,
        borderRadius: BorderRadiuses.Button,
    },
    buttonIcon: {
        ...globalStyle.icon,
        marginRight: Offsets.S
    },
    buttonText: {
        ...globalStyle.buttonText,
        fontWeight: 'bold',
    },
});
