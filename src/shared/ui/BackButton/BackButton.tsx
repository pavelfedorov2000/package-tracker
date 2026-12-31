import { Image, Pressable } from 'react-native';

import { TBackButtonProps } from './BackButton.props';

import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './BackButton.styles';

export const BackButton = ({ onPress }: TBackButtonProps) => {
  return (
    <Pressable style={styles.backButton} onPress={onPress}>
      <Image style={globalStyle.arrowIcon} source={IMAGES.backIcon} />
    </Pressable>
  );
};
