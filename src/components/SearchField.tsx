import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { IMAGES } from '../../assets/images';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Colors } from '../enum/theme/color';
import { FontSizeValue } from '../enum/theme/fontSize';
import { Offsets } from '../enum/theme/offset';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { globalStyle } from '../styles/style';

interface Props {
  setInputText: (text: string) => void;
  onPressScan?: () => void;
  value?: string;
  scan?: boolean;
  placeholder?: string;
}

export const SearchField = ({
  value,
  setInputText,
  onPressScan,
  scan,
  placeholder,
}: Props) => {
  const { scanData } = useTypedSelector((state) => state.scannerReducer);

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
        value={scan ? scanData?.number : value}
      />
      {scan ? (
        <TouchableOpacity style={styles.scanButton} onPress={onPressScan}>
          <Image style={globalStyle.icon} source={IMAGES.scanIcon} />
        </TouchableOpacity>
      ) : null}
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
    outlineStyle: 'none',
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
  scanButton: {
    ...globalStyle.absoluteFull,
    right: 0,
    justifyContent: 'center',
    paddingHorizontal: Offsets.XS,
  },
});
