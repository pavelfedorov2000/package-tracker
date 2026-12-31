import { Image, TextInput, View } from 'react-native';

import { TSearchFieldProps } from './SearchField.props';

import { COLORS } from '@shared/constants';
import { IMAGES } from '@shared/assets';

import { styles } from './SearchField.styles';

export const SearchField = ({
  value,
  setInputText,
  placeholder,
}: TSearchFieldProps) => {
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
