import {
  Image,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { IMAGES } from '../../assets/images';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Colors } from '../enum/theme/color';
import { FontSizeValue } from '../enum/theme/fontSize';
import { Offsets } from '../enum/theme/offset';
import { globalStyle } from '../styles/style';

interface Props {
  setInputText: (text: string) => void;
  value?: string;
  placeholder?: string;
}

export const SearchField = ({
  value,
  setInputText,
  placeholder,
}: Props) => {
  return (
    <View style={styles.searchField}>
      <View style={styles.searchIconWrapper}>
        <Image style={styles.searchIcon} source={IMAGES.searchIcon} />
      </View>
      <TextInput
        onChangeText={(text) => setInputText(text)}
        style={styles.searchFieldInput}
        placeholder={placeholder ?? 'Search'}
        placeholderTextColor={Colors.GRAY}
        value={value}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  searchField: {
    height: 38,
    ...globalStyle.flexRowCenter,
    justifyContent: 'space-between',
    backgroundColor: Colors.BACKGROUND_COLOR_WHITE_OPACITY50,
    borderRadius: BorderRadiuses.Card,
  },
  searchIconWrapper: {
    ...globalStyle.absoluteFull,
    left: 0,
    paddingLeft: Offsets.XS,
    paddingRight: Offsets.XXS,
    justifyContent: 'center',
  },
  searchIcon: {
    width: 16,
    height: 16,
  },
  searchFieldInput: {
    outlineWidth: 0,
    height: 38,
    paddingLeft: 30,
    paddingRight: 38,
    flexGrow: 1,
    fontWeight: 'normal',
    fontSize: FontSizeValue.M,
    lineHeight: 22,
    letterSpacing: -0.408,
    color: Colors.BLACK,
  },
});
