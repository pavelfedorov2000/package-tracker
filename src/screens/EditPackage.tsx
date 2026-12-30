import {
    View,
    StyleSheet,
} from 'react-native';
import { ImageBackground } from '../ui/ImageBackground';
import { IMAGES } from '../../assets/images';
import { globalStyle } from '../styles/style';
import { Header } from '../navigation/Header';
import { Offsets } from '../enum/theme/offset';
import { Colors } from '../enum/theme/color';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Screen } from './Screens';
import { RootStackParamList } from '../navigation/Navigator';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { PackageForm } from '../components/PackageForm';
import { useActions } from '../hooks/useActions';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { showMessage } from 'react-native-flash-message';
import { flashMassage } from '../enum/flashMessage';

type Props = NativeStackScreenProps<RootStackParamList, Screen.EditPackage>;

export const EditPackage = ({ route, navigation }: Props) => {
    const { updatePackage } = useActions();
    const { id } = route.params;

    const { userTitle, trackingCode } = useTypedSelector((state) => state.packageReducer);

    const handleEditPackage = () => {
        updatePackage(id, userTitle, trackingCode);
        showMessage({
            message: flashMassage.Saved,
            type: 'default',
            backgroundColor: Colors.BACKGROUND_COLOR_GRAY_OPACITY10,
            color: Colors.BLACK,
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
        marginTop: Offsets.XS,
    },
    field: {
        position: 'relative',
        height: 46,
        ...globalStyle.flexRowCenter,
        backgroundColor: Colors.WHITE,
        borderRadius: BorderRadiuses.Button,
        marginBottom: Offsets.L
    },
    carrierIcon: {
        ...globalStyle.icon,
        marginRight: Offsets.S,
        marginLeft: Offsets.M
    },
    textField: {
        fontSize: 16,
        lineHeight: 22,
        color: Colors.BLACK,
        paddingLeft: Offsets.S,
        paddingRight: 40
    },
    iconButton: {
        ...globalStyle.absoluteFull,
        right: 0,
        justifyContent: 'center',
        paddingHorizontal: Offsets.M
    }
});
