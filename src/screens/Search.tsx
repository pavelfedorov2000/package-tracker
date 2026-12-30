import { ComponentRef, useState, useEffect, useRef } from 'react';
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
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ImageBackground } from '../ui/ImageBackground';
import { ICON_SIZE_XXS, IMAGES } from '../../assets/images';
import { Package } from '../components/Package';
import { globalStyle } from '../styles/style';
import { SCREENS } from '../constants/screens';
import { RootStackParamList } from '../navigation/types';
import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../constants/theme';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { useBooleanState } from '../hooks/useBooleanState';
import { useCurrentTime } from '../hooks/useCurrentTime';
import { useActions } from '../hooks/useActions';
import { Spinner } from '../ui/Spinner';
import { formatCarrier } from '../utils/formatCarrier';
import { getTimeAgo } from '../utils/getTimeAgo';

type Props = NativeStackScreenProps<RootStackParamList, typeof SCREENS.search>;

export const Search = ({ navigation }: Props) => {
  const [inputText, setInputText] = useState('');
  const { fetchPackages } = useActions();
  const [
    isLoadingPackages,
    { setIsTrue: startLoadingPackages, setIsFalse: finishLoadingPackages },
  ] = useBooleanState(true);
  const currentTime = useCurrentTime();
  const { packages } = useTypedSelector((state) => state.packagesReducer);
  const { carriers } = useTypedSelector((state) => state.carriersReducer);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    const loadPackages = async () => {
      startLoadingPackages();
      await fetchPackages();
      finishLoadingPackages();
    };
    loadPackages();
  }, [fetchPackages, startLoadingPackages, finishLoadingPackages]);

  const filteredPackages = packages.filter((item) =>
    (item.userTitle ?? '').toUpperCase().includes(inputText.toUpperCase()),
  );

  if (isLoadingPackages) {
    return <Spinner />;
  }

  const handlePress = () => {
    inputRef.current?.focus();
  };

  return (
    <View style={styles.search}>
      <ImageBackground source={IMAGES.bgSearch} style={globalStyle.appBg}>
        <View style={styles.searchContainer}>
          <View style={styles.searchContainerRow}>
            <Pressable onPress={handlePress} style={styles.searchField}>
              <View style={globalStyle.flexRowCenter}>
                <Image style={styles.searchIcon} source={IMAGES.searchIcon} />
                <TextInput
                  style={styles.searchTitle}
                  placeholder='Search'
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
                      navigation.navigate(SCREENS.trackShipment, {
                        id: item.id,
                      })
                    }
                  >
                    <Package
                      {...item}
                      carrier={formatCarrier(carriers, item)}
                      timeAgo={getTimeAgo(item.updatedAt, currentTime)}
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
    marginBottom: OFFSETS.l,
  },
  searchField: {
    flexGrow: 1,
    height: 38,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: OFFSETS.xs,
    paddingVertical: 7,
    backgroundColor: COLORS.whiteOpacity50,
    borderRadius: BORDER_RADIUSES.card,
  },
  searchIcon: {
    width: ICON_SIZE_XXS,
    height: ICON_SIZE_XXS,
    marginRight: OFFSETS.xxs,
  },
  searchSubTitle: {
    paddingLeft: 14,
    paddingVertical: OFFSETS.xs,
    fontWeight: 'normal',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.408,
    color: COLORS.violet,
  },
  searchTitle: {
    fontWeight: 'normal',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.408,
    color: COLORS.gray,
  },
  packagesList: {
    flex: 1,
  },
  errorContainer: {
    alignItems: 'center',
    marginTop: 176,
  },
  error: {
    paddingHorizontal: OFFSETS.l,
    paddingVertical: OFFSETS.xs,
    fontWeight: 'normal',
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    letterSpacing: -0.5,
    color: COLORS.gray,
  },
});
