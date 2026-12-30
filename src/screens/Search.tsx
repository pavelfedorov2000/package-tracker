import { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Pressable,
} from 'react-native';
import { ImageBackground } from '../ui/ImageBackground';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ICON_SIZE_XXS, IMAGES } from '../../assets/images';
import { Package } from '../components/Package';
import { globalStyle } from '../styles/style';
import { Screen } from './Screens';
import { RootStackParamList } from '../navigation/Navigator';
import { FontSizeValue } from '../enum/theme/fontSize';
import { Colors } from '../enum/theme/color';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Offsets } from '../enum/theme/offset';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { useBooleanState } from '../hooks/useBooleanState';
import { useActions } from '../hooks/useActions';
import { Spinner } from '../ui/Spinner';
import { formatCarrier } from '../utils/formatCarrier';

type Props = NativeStackScreenProps<RootStackParamList, Screen.Search>;

export const Search = ({ navigation }: Props) => {
  const [inputText, setInputText] = useState('');
  const { fetchPackages } = useActions();
  const [
    isLoadingPackages,
    { setIsTrue: startLoadingPackages, setIsFalse: finishLoadingPackages },
  ] = useBooleanState(true);
  const { packages } = useTypedSelector((state) => state.packagesReducer);
  const { carriers } = useTypedSelector((state) => state.carriersReducer);
  const inputRef = useRef(null);

  useEffect(() => {
    const loadPackages = async () => {
      startLoadingPackages();
      await fetchPackages();
      finishLoadingPackages();
    };
    loadPackages();
  }, []);

  const filteredPackages = packages?.filter((item) =>
    item.userTitle.toUpperCase().includes(inputText.toUpperCase()),
  );

  if (isLoadingPackages) {
    return <Spinner />;
  }

  const handlePress = () => {
    inputRef.current.focus();
  }

  return (
    <View style={styles.search}>
      <ImageBackground source={IMAGES.bgSearch} style={globalStyle.appBg}>
        <View style={styles.searchContainer}>
          <View style={styles.searchContainerRow}>
            <Pressable
              onPress={handlePress}
              style={styles.searchField}
            >
              <View style={globalStyle.flexRowCenter}>
                <Image style={styles.searchIcon} source={IMAGES.searchIcon} />
                <TextInput
                  style={styles.searchTitle}
                  placeholder="Search"
                  onChangeText={(text) => setInputText(text)}
                  value={inputText}
                  ref={inputRef} 
                />
              </View>
              <TouchableOpacity onPress={() => setInputText('')}>
                <Image style={globalStyle.icon} source={IMAGES.closeIcon} />
              </TouchableOpacity>
            </Pressable>
            <TouchableOpacity onPress={() => navigation.popToTop()}>
              <Text style={styles.searchSubTitle}>Cancel</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.packagesList}>
            {filteredPackages.length <= 0 ? (
              <View style={styles.errorContainer}>
                <Text style={styles.error}>
                  Nothing was found for your request
                </Text>
              </View>
            ) : (
              <FlatList
                showsVerticalScrollIndicator={false}
                data={filteredPackages}
                renderItem={({ item }) => (
                  <Pressable
                    onPress={() =>
                      navigation.navigate(Screen.TrackShipment, { id: item.id })
                    }
                  >
                    <Package
                      {...item}
                      carrier={formatCarrier(carriers, item)}
                    />
                  </Pressable>
                )}
              />
            )}
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  search: {
    flex: 1,
  },
  searchContainer: {
    flex: 1,
    marginTop: 70,
  },
  searchContainerRow: {
    flexDirection: 'row',
    marginBottom: Offsets.L,
  },
  searchField: {
    flexGrow: 1,
    height: 38,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Offsets.XS,
    paddingVertical: 7,
    backgroundColor: Colors.BACKGROUND_COLOR_WHITE_OPACITY50,
    borderRadius: BorderRadiuses.Card,
  },
  searchIcon: {
    width: ICON_SIZE_XXS,
    height: ICON_SIZE_XXS,
    marginRight: Offsets.XXS,
  },
  searchSubTitle: {
    paddingLeft: 14,
    paddingVertical: Offsets.XS,
    fontWeight: 'normal',
    fontSize: FontSizeValue.M,
    lineHeight: 22,
    letterSpacing: -0.408,
    color: Colors.VIOLET,
  },
  searchTitle: {
    fontWeight: 'normal',
    fontSize: FontSizeValue.M,
    lineHeight: 22,
    letterSpacing: -0.408,
    color: Colors.GRAY,
  },
  packagesList: {
    flex: 1,
  },
  errorContainer: {
    alignItems: 'center',
    marginTop: 176,
  },
  error: {
    paddingHorizontal: Offsets.L,
    paddingVertical: Offsets.XS,
    fontWeight: 'normal',
    fontSize: FontSizeValue.S,
    lineHeight: 20,
    letterSpacing: -0.5,
    color: Colors.GRAY,
  },
});
