import { ComponentRef, useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  Pressable,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ImageBackground } from '../../ui/ImageBackground';
import { IMAGES } from '../../../assets/images';
import { Package } from '../../components/Package';
import { globalStyle } from '../../styles/style';
import { SCREENS } from '../../constants/screens';
import { RootStackParamList } from '../../navigation/types';
import { useTypedSelector } from '../../hooks/useTypedSelector';
import { useBooleanState } from '../../hooks/useBooleanState';
import { useCurrentTime } from '../../hooks/useCurrentTime';
import { useActions } from '../../hooks/useActions';
import { Spinner } from '../../ui/Spinner';
import { formatCarrier } from '../../utils/formatCarrier';
import { getTimeAgo } from '../../utils/getTimeAgo';
import { styles } from './Search.styles';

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
