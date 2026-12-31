import { Image, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { usePackageFormActions } from '@features/package-form';

import { SCREENS, TRootStackParamList } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './Header.styles';

type Props = Pick<
  NativeStackScreenProps<TRootStackParamList, typeof SCREENS.home>,
  'navigation'
>;

export const Header = ({ navigation }: Props) => {
  const { resetPackageForm } = usePackageFormActions();

  const handleAddPackagePress = () => {
    navigation.navigate(SCREENS.addPackage);
    resetPackageForm();
  };

  return (
    <SafeAreaView edges={['top']} style={styles.header}>
      <View style={styles.ordersField}>
        <View>
          <Text style={styles.title}>Orders</Text>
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
          <Text style={styles.searchTitle}>Search</Text>
        </View>
      </Pressable>
    </SafeAreaView>
  );
};
