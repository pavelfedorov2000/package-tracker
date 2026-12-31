import { Image, Pressable } from 'react-native';

import { TCopyButtonProps } from './CopyButton.props';

import { useCopyToClipboard } from '@shared/hooks';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';

export const CopyButton = ({ code }: TCopyButtonProps) => {
  const copyToClipboard = useCopyToClipboard();

  return (
    <Pressable onPress={() => copyToClipboard(code)} style={globalStyle.icon}>
      <Image style={globalStyle.icon} source={IMAGES.copyIcon} />
    </Pressable>
  );
};
