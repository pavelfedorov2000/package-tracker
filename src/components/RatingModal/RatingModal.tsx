import {
  Image,
  Modal,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import { IMAGES } from '../../../assets/images';
import { RatingBar } from '../RatingBar';

import { styles } from './RatingModal.styles';

export interface Props {
  isVisible: boolean;
  onClose: () => void;
}

export const RatingModal = ({ isVisible, onClose }: Props) => {
  return (
    <Modal transparent animationType='fade' visible={isVisible}>
      <View style={styles.background}>
        <View style={styles.content}>
          <View style={styles.items}>
            <View style={styles.header}>
              <TouchableWithoutFeedback onPress={onClose}>
                <Image style={styles.closeIcon} source={IMAGES.closeIcon} />
              </TouchableWithoutFeedback>
            </View>
            <Text style={styles.text}>Please Rate Us</Text>
            <View style={styles.stars}>
              <RatingBar />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};
