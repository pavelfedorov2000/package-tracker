import { ComponentRef, useRef, useState } from 'react';
import {
  Image,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { PackageList } from '@widgets/package-list';
import { usePackages } from '@entities/package';
import { SEARCH_TEXTS } from './constants';

import { ImageBackground } from '@shared/ui';
import { getItemsByText } from '@shared/lib';
import { SCREENS, TScreenProps } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './Search.styles';

export const Search = ({ navigation }: TScreenProps<typeof SCREENS.search>) => {
  const [inputText, setInputText] = useState('');
  const { packages } = usePackages();
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const filteredPackages = getItemsByText(
    packages,
    inputText,
    ({ userTitle }) => userTitle,
  );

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
                  placeholder={SEARCH_TEXTS.placeholder}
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
              <Text style={styles.searchSubTitle}>{SEARCH_TEXTS.cancel}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.packagesList}>
            {filteredPackages.length <= 0 ? (
              <View style={styles.errorContainer}>
                <Text style={styles.error}>{SEARCH_TEXTS.notFound}</Text>
              </View>
            ) : (
              <PackageList
                packages={filteredPackages}
                showsVerticalScrollIndicator={false}
                onPressPackage={(id) =>
                  navigation.navigate(SCREENS.trackShipment, { id })
                }
              />
            )}
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};
