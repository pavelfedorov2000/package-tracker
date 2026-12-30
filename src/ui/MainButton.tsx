import { Text, TouchableHighlight, StyleSheet } from 'react-native';
import { BORDER_RADIUSES, COLORS, FONT_SIZES, OFFSETS } from '../constants/theme';

interface Props {
  onPress: () => void;
  title: string;
  color?: string;
}

export const MainButton = ({ onPress, title, color }: Props) => {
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

const styles = StyleSheet.create({
    mainButton: {
        width: 192,
        height: 48,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.black,
        borderRadius: BORDER_RADIUSES.card,
        marginTop: OFFSETS.xxl,
    },
    mainButtonText: {
        fontWeight: '600',
        fontSize: FONT_SIZES.m,
        lineHeight: 22,
        letterSpacing: -0.408,
        color: COLORS.white,
    },
});