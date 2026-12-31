import { Image, Modal, Pressable, Text, View } from 'react-native';

import { DeletePackagePopup } from '@features/delete-package';
import { EDIT_SHIPMENT_MODAL_TEXTS } from './constants';
import { TEditShipmentModalProps } from './EditShipmentModal.props';

import { useBooleanState } from '@shared/hooks';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './EditShipmentModal.styles';

export const EditShipmentModal = ({
  id,
  isVisible,
  onClose,
  onPressEdit,
  onDeleteSuccess,
}: TEditShipmentModalProps) => {
  const [
    isDeletePopupVisible,
    { setIsTrue: openDeletePopup, setIsFalse: closeDeletePopup },
  ] = useBooleanState();

  const handlePressEdit = () => {
    onClose();
    onPressEdit();
  };

  const handlePressDelete = () => {
    onClose();
    openDeletePopup();
  };

  return (
    <>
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
              <Text style={globalStyle.buttonText}>
                {EDIT_SHIPMENT_MODAL_TEXTS.edit}
              </Text>
            </Pressable>
            <Pressable onPress={handlePressDelete} style={styles.deleteButton}>
              <Text style={styles.deleteButtonText}>
                {EDIT_SHIPMENT_MODAL_TEXTS.delete}
              </Text>
            </Pressable>
          </View>
          <Pressable onPress={onClose} style={styles.cancelButton}>
            <Text style={styles.cancelButtonText}>
              {EDIT_SHIPMENT_MODAL_TEXTS.cancel}
            </Text>
          </Pressable>
        </View>
      </Modal>
      <DeletePackagePopup
        id={id}
        isVisible={isDeletePopupVisible}
        onClose={closeDeletePopup}
        onSuccess={onDeleteSuccess}
      />
    </>
  );
};
