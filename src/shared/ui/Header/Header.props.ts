import { ImageSourcePropType } from 'react-native';

type THeaderButtonIcon = {
  icon: ImageSourcePropType;
  onPress?: () => void;
};

export type THeaderProps = {
  title: string;
  buttonIcons?: THeaderButtonIcon[];
  textButton?: string;
  onPressTextButton?: () => void;
};
