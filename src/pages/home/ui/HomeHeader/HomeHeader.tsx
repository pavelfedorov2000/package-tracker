import { Image, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { usePackageFormActions } from '@features/package-form';
import { HOME_HEADER_TEXTS } from './constants';
import { THomeHeaderProps } from './HomeHeader.props';

import { SCREENS } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './HomeHeader.styles';

export const HomeHeader = ({ navigation }: THomeHeaderProps) => {
  const { resetPackageForm } = usePackageFormActions();

  const handleAddPackagePress = () => {
    navigation.navigate(SCREENS.addPackage);
    resetPackageForm();
  };

  return (
    <SafeAreaView edges={['top']} style={styles.header}>
      <View style={styles.ordersField}>
        <View>
          <Text style={styles.title}>{HOME_HEADER_TEXTS.title}</Text>
        </View>
        <View style={globalStyle.flexRowCenter}>
          <TouchableOpacity
            onPress={() => navigation.navigate(SCREENS.settings)}
          >
            <Image style={styles.settingIcon} source={IMAGES.settingIcon} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleAddPackagePress}>
            <Image style={globalStyle.icon} source={IMAGES.addIcon} />
          </TouchableOpacity>
        </View>
      </View>
      <Pressable
        style={styles.searchField}
        onPress={() => navigation.navigate(SCREENS.search)}
      >
        <View style={globalStyle.flexRowCenter}>
          <Image style={styles.searchIcon} source={IMAGES.searchIcon} />
          <Text style={styles.searchTitle}>{HOME_HEADER_TEXTS.search}</Text>
        </View>
      </Pressable>
    </SafeAreaView>
  );
};
