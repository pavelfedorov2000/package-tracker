import { Text, View, Image, TouchableOpacity, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { IMAGES } from '../../../assets/images';
import { SCREENS } from '../../constants/screens';
import { RootStackParamList } from '../../navigation/types';
import { globalStyle } from '../../styles/style';
import { useActions } from '../../hooks/useActions';
import { CARRIER_PLACEHOLDER } from '../../constants/carrierPlaceholder';
import { styles } from './Header.styles';

type Props = Pick<
  NativeStackScreenProps<RootStackParamList, typeof SCREENS.home>,
  'navigation'
>;

export const Header = ({ navigation }: Props) => {
  const { addTrackingCode, addCarrier, addPackageTitle } = useActions();

  const handleAddPackagePress = () => {
    navigation.navigate(SCREENS.addPackage);
    addTrackingCode('');
    addCarrier({
      title: '',
      readable: CARRIER_PLACEHOLDER,
      logo: '',
      siteUrl: '',
    });
    addPackageTitle('');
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
