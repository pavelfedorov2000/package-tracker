import { Image, Pressable } from 'react-native';

import { IMAGES } from '../../../assets/images';
import { globalStyle } from '../../styles/style';

import { styles } from './BackButton.styles';

interface Props {
  onPress: () => void;
}

export const BackButton = ({ onPress }: Props) => {
  return (
    <Pressable style={styles.backButton} onPress={onPress}>
      <Image style={globalStyle.arrowIcon} source={IMAGES.backIcon} />
    </Pressable>
  );
};
