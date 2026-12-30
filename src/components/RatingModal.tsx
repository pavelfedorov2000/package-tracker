import {
  Modal,
  StyleSheet,
  View,
  Image,
  Text,
  TouchableWithoutFeedback,
} from 'react-native';
import { IMAGES } from '../../assets/images';
import { COLORS, FONT_SIZES } from '../constants/theme';
import { RatingBar } from './RatingBar';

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

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: COLORS.blackOpacity50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    width: 358,
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 30,
    borderRadius: 20,
    elevation: 20,
  },
  items: {
    alignItems: 'center',
  },
  header: {
    width: '100%',
    height: 40,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  closeIcon: {
    width: 30,
    height: 30,
  },
  stars: {
    alignItems: 'center',
  },
  text: {
    fontWeight: '600',
    textAlign: 'center',
    fontSize: FONT_SIZES.s,
    color: COLORS.black,
  },
});
