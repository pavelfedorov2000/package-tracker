import { Image, Modal, Pressable, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { IMAGES } from '../../../assets/images';
import { SCREENS } from '../../constants/screens';
import { useActions } from '../../hooks/useActions';
import { globalStyle } from '../../styles/style';

import { styles } from './EditShipmentModal.styles';

interface Props {
  id: string;
  trackingCode: string;
  userTitle?: string;
  isVisible: boolean;
  onClose: () => void;
  onPressDelete: () => void;
}

export const EditShipmentModal = ({
  id,
  trackingCode,
  userTitle,
  isVisible,
  onClose,
  onPressDelete,
}: Props) => {
  const navigation = useNavigation();
  const { addTrackingCode, addPackageTitle } = useActions();

  const handlePressEdit = () => {
    addTrackingCode(trackingCode);
    addPackageTitle(userTitle ?? '');

    onClose();
    navigation.navigate(SCREENS.editPackage, { id });
  };

  const handlePressDelete = () => {
    onClose();
    onPressDelete();
  };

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
          <Image
            style={globalStyle.buttonGradient}
            source={IMAGES.buttonsOpacity}
          />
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
  );
};
