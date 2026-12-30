import {
    View,
    StyleSheet,
} from 'react-native';
import { ImageBackground } from '../ui/ImageBackground';
import { IMAGES } from '../../assets/images';
import { globalStyle } from '../styles/style';
import { Header } from '../navigation/Header';
import { BORDER_RADIUSES, COLORS, OFFSETS } from '../constants/theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SCREENS } from '../constants/screens';
import { RootStackParamList } from '../navigation/Navigator';
import { PackageForm } from '../components/PackageForm';
import { useActions } from '../hooks/useActions';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { showMessage } from 'react-native-flash-message';
import { FLASH_MESSAGES } from '../constants/flashMessages';

type Props = NativeStackScreenProps<RootStackParamList, typeof SCREENS.editPackage>;

export const EditPackage = ({ route, navigation }: Props) => {
    const { updatePackage } = useActions();
    const { id } = route.params;

    const { userTitle, trackingCode } = useTypedSelector((state) => state.packageReducer);

    const handleEditPackage = () => {
        updatePackage(id, userTitle, trackingCode);
        showMessage({
            message: FLASH_MESSAGES.saved,
            type: 'default',
            backgroundColor: COLORS.grayOpacity10,
            color: COLORS.black,
        });
        navigation.goBack();
    }

    return (
        <View style={{ flex: 1 }}>
            <ImageBackground source={IMAGES.bgSearch} style={globalStyle.appBg}>
                <Header title='Edit Shipment' textButton='Save' onPressTextButton={handleEditPackage} />
                <View style={styles.container}>
                    <View style={styles.main}>
                        <PackageForm />
                    </View>
                </View>
            </ImageBackground >
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center'
    },
    main: {
        flex: 1,
        marginTop: OFFSETS.xs,
    },
    field: {
        position: 'relative',
        height: 46,
        ...globalStyle.flexRowCenter,
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUSES.button,
        marginBottom: OFFSETS.l
    },
    carrierIcon: {
        ...globalStyle.icon,
        marginRight: OFFSETS.s,
        marginLeft: OFFSETS.m
    },
    textField: {
        fontSize: 16,
        lineHeight: 22,
        color: COLORS.black,
        paddingLeft: OFFSETS.s,
        paddingRight: 40
    },
    iconButton: {
        ...globalStyle.absoluteFull,
        right: 0,
        justifyContent: 'center',
        paddingHorizontal: OFFSETS.m
    }
});
