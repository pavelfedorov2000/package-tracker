import { Text, TouchableHighlight } from 'react-native';

import { COLORS } from '../../constants/theme';

import { styles } from './MainButton.styles';

interface Props {
  onPress: () => void;
  title: string;
}

export const MainButton = ({ onPress, title }: Props) => {
  return (
    <TouchableHighlight
      onPress={onPress}
      underlayColor={COLORS.gray}
      style={styles.mainButton}
    >
      <Text style={styles.mainButtonText}>{title}</Text>
    </TouchableHighlight>
  );
};
