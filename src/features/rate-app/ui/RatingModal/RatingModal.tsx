import {
  Image,
  Modal,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import { RatingBar } from '../RatingBar';
import { RATING_MODAL_TEXTS } from './constants';
import { TRatingModalProps } from './RatingModal.props';

import { IMAGES } from '@shared/assets';

import { styles } from './RatingModal.styles';

export const RatingModal = ({ isVisible, onClose }: TRatingModalProps) => {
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
            <Text style={styles.text}>{RATING_MODAL_TEXTS.title}</Text>
            <View style={styles.stars}>
              <RatingBar />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};
