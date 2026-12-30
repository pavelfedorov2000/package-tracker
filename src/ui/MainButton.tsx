import { Text, TouchableHighlight, StyleSheet } from 'react-native';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Colors } from '../enum/theme/color';
import { FontSizeValue } from '../enum/theme/fontSize';
import { Offsets } from '../enum/theme/offset';

interface Props {
  onPress: () => void;
  title: string;
  color?: string;
}

export const MainButton = ({ onPress, title, color }: Props) => {
  return (
    <TouchableHighlight
      onPress={onPress}
      underlayColor={Colors.GRAY}
      style={styles.mainButton}
    >
      <Text style={styles.mainButtonText}>{title}</Text>
    </TouchableHighlight>
  );
};

const styles = StyleSheet.create({
    mainButton: {
        width: 192,
        height: 48,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.BLACK,
        borderRadius: BorderRadiuses.Card,
        marginTop: Offsets.XXL,
    },
    mainButtonText: {
        fontWeight: '600',
        fontSize: FontSizeValue.M,
        lineHeight: 22,
        letterSpacing: -0.408,
        color: Colors.WHITE,
    },
});