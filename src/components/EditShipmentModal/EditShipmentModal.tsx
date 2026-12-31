import { Image, Modal, Pressable, Text, View } from 'react-native';

import { TEditShipmentModalProps } from './EditShipmentModal.props';

import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './EditShipmentModal.styles';

export const EditShipmentModal = ({
  isVisible,
  onClose,
  onPressEdit,
  onPressDelete,
}: TEditShipmentModalProps) => {
  const handlePressEdit = () => {
    onClose();
    onPressEdit();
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
