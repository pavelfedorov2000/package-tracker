import { useNavigation } from '@react-navigation/core';
import {
    View,
    Pressable,
    Image,
    Text,
    StyleSheet,
    Modal
} from 'react-native';
import { IMAGES } from '../../assets/images';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Colors } from '../enum/theme/color';
import { Offsets } from '../enum/theme/offset';
import { useActions } from '../hooks/useActions';
import { Carrier } from '../interfaces/Carrier';
import { Screen } from '../screens/Screens';
import { globalStyle } from '../styles/style';

interface Props {
    id: string;
    trackingCode: string;
    carrier?: Carrier;
    userTitle: string;
    editModalVisible: boolean;
    setEditModalVisible: (visible: boolean) => void;
    setDeleteModalVisible: (visible: boolean) => void;
}

export const EditShipmentModal = ({ id, trackingCode, carrier, userTitle, editModalVisible, setEditModalVisible, setDeleteModalVisible }: Props) => {
    const navigation = useNavigation();
    const { addTrackingCode, addCarrier, addPackageTitle } = useActions();

    const handlePressEdit = () => {
        addTrackingCode(trackingCode);
        addCarrier(carrier);
        addPackageTitle(userTitle);

        setEditModalVisible(false);
        navigation.navigate(Screen.EditPackage, { id });
    }

    const handlePressDelete = () => {
        setEditModalVisible(false);
        setDeleteModalVisible(true);
    }

    return (
        <Modal
            style={styles.modal}
            animationType='slide'
            transparent
            visible={editModalVisible}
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
                <Pressable onPress={() => setEditModalVisible(false)} style={styles.cancelButton}>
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
        paddingHorizontal: Offsets.L,
        paddingBottom: Offsets.XXL
    },
    buttonsWrapper: {
        marginBottom: Offsets.XS,
    },
    editButton: {
        ...globalStyle.buttonWrapper,
        ...globalStyle.modalButton,
        borderTopLeftRadius: BorderRadiuses.Alert,
        borderTopRightRadius: BorderRadiuses.Alert,
        borderBottomWidth: 0.5,
        borderBottomColor: Colors.GRAY
    },
    deleteButton: {
        ...globalStyle.buttonWrapper,
        ...globalStyle.modalButton,
        borderBottomLeftRadius: BorderRadiuses.Alert,
        borderBottomRightRadius: BorderRadiuses.Alert,
    },
    deleteButtonText: {
        ...globalStyle.buttonText,
        color: Colors.RED,
    },
    cancelButton: {
        ...globalStyle.buttonWrapper,
        ...globalStyle.modalButton,
        backgroundColor: Colors.WHITE,
        borderRadius: BorderRadiuses.Alert,
    },
    cancelButtonText: {
        ...globalStyle.buttonText,
        fontWeight: '500'
    }
});
