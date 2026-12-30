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
import { FontSizeValue } from '../enum/theme/fontSize';
import { Screen } from '../screens/Screens';
import { RootStackParamList } from '../navigation/Navigator';
import { Colors } from '../enum/theme/color';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { globalStyle } from '../styles/style';
import { Offsets } from '../enum/theme/offset';
import { useActions } from '../hooks/useActions';
import { CARRIER_PLACEHOLDER } from '../constants/carrierPlaceholder';

type Props = NativeStackScreenProps<RootStackParamList>;

export const Header = ({ navigation }: Props) => {
    const { addTrackingCode, addCarrier, addPackageTitle } = useActions();

    const handleAddPackagePress = () => {
        navigation.navigate(Screen.AddPackage);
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
                        onPress={() => navigation.navigate(Screen.Settings)}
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
                onPress={() => navigation.navigate(Screen.Search)}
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
        marginBottom: Offsets.XS,
    },
    title: {
        fontWeight: '600',
        fontSize: FontSizeValue.L,
        lineHeight: 41,
        letterSpacing: -0.378,
        color: Colors.BLACK,
    },
    settingIcon: {
        ...globalStyle.icon,
        marginRight: Offsets.L,
    },
    searchField: {
        height: 38,
        ...globalStyle.flexRowCenter,
        justifyContent: 'space-between',
        paddingHorizontal: Offsets.XS,
        backgroundColor: Colors.BACKGROUND_COLOR_WHITE_OPACITY50,
        borderRadius: BorderRadiuses.Card,
    },
    searchIcon: {
        width: ICON_SIZE_XXS,
        height: ICON_SIZE_XXS,
        marginRight: Offsets.XXS,
    },
    searchTitle: {
        fontWeight: '400',
        fontSize: FontSizeValue.M,
        lineHeight: 22,
        letterSpacing: -0.408,
        color: Colors.GRAY,
    },
});
