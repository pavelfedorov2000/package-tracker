import {
  Modal,
  StyleSheet,
  View,
  Image,
  Text,
  TouchableWithoutFeedback,
} from 'react-native';
import { IMAGES } from '../../assets/images';
import { Colors } from '../enum/theme/color';
import { FontSizeValue } from '../enum/theme/fontSize';
import { RatingBar } from './RatingBar';

export interface Props {
  visible: boolean;
  setVisible: boolean;
}

export const RatingModal = ({ visible, setVisible }: Props) => {
  return (
    <Modal transparent animationType='fade' visible={visible}>
      <View style={styles.background}>
        <View style={styles.content}>
          <View style={styles.items}>
            <View style={styles.header}>
              <TouchableWithoutFeedback onPress={() => setVisible(false)}>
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
    backgroundColor: Colors.BACKGROUND_COLOR_GRAY_OPACITY50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    width: 358,
    backgroundColor: Colors.WHITE,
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
    fontSize: FontSizeValue.S,
    color: Colors.BLACK,
  },
});
