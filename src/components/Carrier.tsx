import { useNavigation } from '@react-navigation/native';
import {
    Image,
    StyleSheet,
    Text,
    Pressable
} from 'react-native';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Colors } from '../enum/theme/color';
import { Offsets } from '../enum/theme/offset';
import { Carrier as CarrierType } from '../interfaces/Carrier';
import { useActions } from '../hooks/useActions';
import { globalStyle } from '../styles/style';

export const Carrier = ({ title, readable, logo, siteUrl }: CarrierType) => {
    const navigation = useNavigation();
    const { addCarrier } = useActions();

    const onAddCarrier = () => {
        addCarrier({
            title,
            readable,
            logo,
            siteUrl
        });
        navigation.goBack();
    }

    return (
        <Pressable onPress={onAddCarrier} style={styles.card}>
            <Image style={styles.logo} source={{
                uri: logo
            }} />
            <Text style={styles.title}>{readable}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    card: {
        ...globalStyle.flexRowCenter,
        backgroundColor: Colors.WHITE,
        borderRadius: BorderRadiuses.Button,
        paddingVertical: 11,
        paddingHorizontal: Offsets.M,
        marginBottom: Offsets.XS
    },
    logo: {
        ...globalStyle.icon,
        marginRight: Offsets.S
    },
    title: {
        fontSize: 16,
        lineHeight: 22,
        color: Colors.BLACK
    }
});
