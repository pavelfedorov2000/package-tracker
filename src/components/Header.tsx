import {
    StyleSheet,
    Text,
    View,
    Image,
    TouchableOpacity,
    Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ICON_SIZE_XXS, IMAGES } from '../../assets/images';
import { BORDER_RADIUSES, COLORS, FONT_SIZES, OFFSETS } from '../constants/theme';
import { SCREENS } from '../constants/screens';
import { RootStackParamList } from '../navigation/Navigator';
import { globalStyle } from '../styles/style';
import { useActions } from '../hooks/useActions';
import { CARRIER_PLACEHOLDER } from '../constants/carrierPlaceholder';

type Props = NativeStackScreenProps<RootStackParamList>;

export const Header = ({ navigation }: Props) => {
    const { addTrackingCode, addCarrier, addPackageTitle } = useActions();

    const handleAddPackagePress = () => {
        navigation.navigate(SCREENS.addPackage);
        addTrackingCode('');
        addCarrier({
            title: '',
            readable: CARRIER_PLACEHOLDER,
            logo: '',
            siteUrl: '',
        });
        addPackageTitle('');
    };

    return (
        <SafeAreaView edges={['top']} style={styles.header}>
            <View style={styles.ordersField}>
                <View>
                    <Text style={styles.title}>Orders</Text>
                </View>
                <View style={globalStyle.flexRowCenter}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate(SCREENS.settings)}
                    >
                        <Image style={styles.settingIcon} source={IMAGES.settingIcon} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleAddPackagePress}>
                        <Image style={globalStyle.icon} source={IMAGES.addIcon} />
                    </TouchableOpacity>
                </View>
            </View>
            <Pressable
                style={styles.searchField}
                onPress={() => navigation.navigate(SCREENS.search)}
            >
                <View style={globalStyle.flexRowCenter}>
                    <Image style={styles.searchIcon} source={IMAGES.searchIcon} />
                    <Text style={styles.searchTitle}>Search</Text>
                </View>
            </Pressable>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    header: {
        height: 149,
        justifyContent: 'center',
    },
    ordersField: {
        ...globalStyle.flexRowCenter,
        justifyContent: 'space-between',
        marginBottom: OFFSETS.xs,
    },
    title: {
        fontWeight: '600',
        fontSize: FONT_SIZES.l,
        lineHeight: 41,
        letterSpacing: -0.378,
        color: COLORS.black,
    },
    settingIcon: {
        ...globalStyle.icon,
        marginRight: OFFSETS.l,
    },
    searchField: {
        height: 38,
        ...globalStyle.flexRowCenter,
        justifyContent: 'space-between',
        paddingHorizontal: OFFSETS.xs,
        backgroundColor: COLORS.whiteOpacity50,
        borderRadius: BORDER_RADIUSES.card,
    },
    searchIcon: {
        width: ICON_SIZE_XXS,
        height: ICON_SIZE_XXS,
        marginRight: OFFSETS.xxs,
    },
    searchTitle: {
        fontWeight: '400',
        fontSize: FONT_SIZES.m,
        lineHeight: 22,
        letterSpacing: -0.408,
        color: COLORS.gray,
    },
});
