import {
  ImageBackground as NativeImageBackground,
  ImageBackgroundProps,
} from 'react-native';

import { styles } from './ImageBackground.styles';

/** On web the image keeps its own size by default, so it is stretched to the container here. */
export const ImageBackground = ({
  imageStyle,
  ...props
}: ImageBackgroundProps) => (
  <NativeImageBackground imageStyle={[styles.image, imageStyle]} {...props} />
);
