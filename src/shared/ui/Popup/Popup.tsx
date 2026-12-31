import { Modal, Pressable, Text, View } from 'react-native';

import { POPUP_TEXTS } from './constants';
import { TPopupProps } from './Popup.props';

import { OFFSETS } from '@shared/constants';

import { styles } from './Popup.styles';

export const Popup = ({
  isVisible,
  onClose,
  title,
  subtitle,
  actionButtonText,
  handleActionButtonPress,
}: TPopupProps) => {
  return (
    <Modal transparent animationType='fade' visible={isVisible}>
      <View style={styles.background}>
        <View style={styles.modal}>
          <View style={styles.textView}>
            <Text style={styles.title}>{title}</Text>
            <Text style={{ ...styles.title, marginBottom: OFFSETS.xxxs }}>
              {subtitle}?
            </Text>
            <Text style={styles.subTitle}>{POPUP_TEXTS.warning}</Text>
          </View>
          <View style={styles.buttonView}>
            <Pressable style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.buttonText}>{POPUP_TEXTS.cancel}</Text>
            </Pressable>
            <Pressable
              style={styles.actionButton}
              onPress={handleActionButtonPress}
            >
              <Text style={styles.actionButtonText}>{actionButtonText}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};
