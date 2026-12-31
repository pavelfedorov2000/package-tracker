import { Text, TouchableHighlight } from 'react-native';

import { TMainButtonProps } from './MainButton.props';

import { COLORS } from '@shared/constants';

import { styles } from './MainButton.styles';

export const MainButton = ({ onPress, title }: TMainButtonProps) => {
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
