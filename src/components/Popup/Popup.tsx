import { Modal, Pressable, Text, View } from 'react-native';

import { OFFSETS } from '../../constants/theme';

import { styles } from './Popup.styles';

export interface Props {
  title: string;
  subtitle: string;
  actionButtonText: string;
  isVisible: boolean;
  onClose: () => void;
  handleActionButtonPress: () => void;
}

export const Popup = ({
  isVisible,
  onClose,
  title,
  subtitle,
  actionButtonText,
  handleActionButtonPress,
}: Props) => {
  return (
    <Modal transparent animationType='fade' visible={isVisible}>
      <View style={styles.background}>
        <View style={styles.modal}>
          <View style={styles.textView}>
            <Text style={styles.title}>{title}</Text>
            <Text style={{ ...styles.title, marginBottom: OFFSETS.xxxs }}>
              {subtitle}?
            </Text>
            <Text style={styles.subTitle}>This action is irreversible</Text>
          </View>
          <View style={styles.buttonView}>
            <Pressable style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.buttonText}>Cancel</Text>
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
