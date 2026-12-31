import { ComponentRef, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { getCarrierByCode, useCarriers } from '@entities/carrier';
import {
  getPackagesByTitle,
  PackageCard,
  usePackages,
} from '@entities/package';

import { ImageBackground, Spinner } from '@shared/ui';
import { getTimeAgo } from '@shared/lib';
import { useBooleanState, useCurrentTime } from '@shared/hooks';
import { SCREENS, TRootStackParamList } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './Search.styles';

type Props = NativeStackScreenProps<TRootStackParamList, typeof SCREENS.search>;

export const Search = ({ navigation }: Props) => {
  const [inputText, setInputText] = useState('');
  const [
    isLoadingPackages,
    { setIsTrue: startLoadingPackages, setIsFalse: finishLoadingPackages },
  ] = useBooleanState(true);
  const currentTime = useCurrentTime();
  const { packages, fetchPackages } = usePackages();
  const { carriers } = useCarriers();
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    const loadPackages = async () => {
      startLoadingPackages();
      await fetchPackages();
      finishLoadingPackages();
    };
    loadPackages();
  }, [fetchPackages, startLoadingPackages, finishLoadingPackages]);

  const filteredPackages = getPackagesByTitle(packages, inputText);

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
                    <PackageCard
                      {...item}
                      carrier={
                        getCarrierByCode(carriers, item.carrier)?.readable
                      }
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
