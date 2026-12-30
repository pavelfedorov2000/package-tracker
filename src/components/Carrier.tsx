import { useNavigation } from '@react-navigation/native';
import {
    Image,
    StyleSheet,
    Text,
    Pressable
} from 'react-native';
import { BORDER_RADIUSES, COLORS, OFFSETS } from '../constants/theme';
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
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUSES.button,
        paddingVertical: 11,
        paddingHorizontal: OFFSETS.m,
        marginBottom: OFFSETS.xs
    },
    logo: {
        ...globalStyle.icon,
        marginRight: OFFSETS.s
    },
    title: {
        fontSize: 16,
        lineHeight: 22,
        color: COLORS.black
    }
});
