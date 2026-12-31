import { Image, TextInput, View } from 'react-native';

import { IMAGES } from '../../../assets/images';
import { COLORS } from '../../constants/theme';

import { styles } from './SearchField.styles';

interface Props {
  setInputText: (text: string) => void;
  value?: string;
  placeholder?: string;
}

export const SearchField = ({ value, setInputText, placeholder }: Props) => {
  return (
    <View style={styles.searchField}>
      <View style={styles.searchIconWrapper}>
        <Image style={styles.searchIcon} source={IMAGES.searchIcon} />
      </View>
      <TextInput
        onChangeText={(text) => setInputText(text)}
        style={styles.searchFieldInput}
        placeholder={placeholder ?? 'Search'}
        placeholderTextColor={COLORS.gray}
        value={value}
      />
    </View>
  );
};
