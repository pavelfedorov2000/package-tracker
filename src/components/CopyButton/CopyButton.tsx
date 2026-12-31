import { Image, Pressable } from 'react-native';

import { IMAGES } from '../../../assets/images';
import useCopyToClipboard from '../../hooks/useCopyToClipboard';
import { globalStyle } from '../../styles/style';

interface Props {
  code: string;
}

export const CopyButton = ({ code }: Props) => {
  const [copyToClipboard] = useCopyToClipboard();

  return (
    <Pressable onPress={() => copyToClipboard(code)} style={globalStyle.icon}>
      <Image style={globalStyle.icon} source={IMAGES.copyIcon} />
    </Pressable>
  );
};
