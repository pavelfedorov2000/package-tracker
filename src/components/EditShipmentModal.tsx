import { useNavigation } from '@react-navigation/native';
import {
    View,
    Pressable,
    Image,
    Text,
    StyleSheet,
    Modal
} from 'react-native';
import { IMAGES } from '../../assets/images';
import { BORDER_RADIUSES, COLORS, OFFSETS } from '../constants/theme';
import { useActions } from '../hooks/useActions';
import { Carrier } from '../interfaces/Carrier';
import { SCREENS } from '../constants/screens';
import { globalStyle } from '../styles/style';

interface Props {
    id: string;
    trackingCode: string;
    carrier?: Carrier;
    userTitle: string;
    isVisible: boolean;
    onClose: () => void;
    onPressDelete: () => void;
}

export const EditShipmentModal = ({ id, trackingCode, carrier, userTitle, isVisible, onClose, onPressDelete }: Props) => {
    const navigation = useNavigation();
    const { addTrackingCode, addCarrier, addPackageTitle } = useActions();

    const handlePressEdit = () => {
        addTrackingCode(trackingCode);
        addCarrier(carrier);
        addPackageTitle(userTitle);

        onClose();
        navigation.navigate(SCREENS.editPackage, { id });
    }

    const handlePressDelete = () => {
        onClose();
        onPressDelete();
    }

    return (
        <Modal
            style={styles.modal}
            animationType='slide'
            transparent
            visible={isVisible}
        >
            <Image style={styles.overlay} source={IMAGES.overlay} />
            <View style={styles.buttonsGroup}>
                <View style={styles.buttonsWrapper}>
                    <Image style={globalStyle.buttonGradient} source={IMAGES.buttonsOpacity} />
                    <Pressable onPress={handlePressEdit} style={styles.editButton}>
                        <Text style={globalStyle.buttonText}>Edit Shipment</Text>
                    </Pressable>
                    <Pressable onPress={handlePressDelete} style={styles.deleteButton}>
                        <Text style={styles.deleteButtonText}>Delete</Text>
                    </Pressable>
                </View>
                <Pressable onPress={onClose} style={styles.cancelButton}>
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                </Pressable>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    modal: {
        ...globalStyle.absoluteFull,
        right: 0,
        left: 0,
        zIndex: 100
    },
    overlay: {
        ...globalStyle.buttonGradient,
    },
    buttonsGroup: {
        marginTop: 'auto',
        paddingHorizontal: OFFSETS.l,
        paddingBottom: OFFSETS.xxl
    },
    buttonsWrapper: {
        marginBottom: OFFSETS.xs,
    },
    editButton: {
        ...globalStyle.buttonWrapper,
        ...globalStyle.modalButton,
        borderTopLeftRadius: BORDER_RADIUSES.alert,
        borderTopRightRadius: BORDER_RADIUSES.alert,
        borderBottomWidth: 0.5,
        borderBottomColor: COLORS.gray
    },
    deleteButton: {
        ...globalStyle.buttonWrapper,
        ...globalStyle.modalButton,
        borderBottomLeftRadius: BORDER_RADIUSES.alert,
        borderBottomRightRadius: BORDER_RADIUSES.alert,
    },
    deleteButtonText: {
        ...globalStyle.buttonText,
        color: COLORS.red,
    },
    cancelButton: {
        ...globalStyle.buttonWrapper,
        ...globalStyle.modalButton,
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUSES.alert,
    },
    cancelButtonText: {
        ...globalStyle.buttonText,
        fontWeight: '500'
    }
});
