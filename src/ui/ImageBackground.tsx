import {
  ImageBackground as NativeImageBackground,
  ImageBackgroundProps,
  StyleSheet,
} from 'react-native';

/** On web the image keeps its own size by default, so it is stretched to the container here. */
export const ImageBackground = ({
  imageStyle,
  ...props
}: ImageBackgroundProps) => (
  <NativeImageBackground imageStyle={[styles.image, imageStyle]} {...props} />
);

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
});
