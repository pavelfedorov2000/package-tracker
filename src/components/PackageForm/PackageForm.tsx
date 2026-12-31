import { Image, Pressable, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

import { IMAGES } from '../../../assets/images';
import { CARRIER_PLACEHOLDER } from '../../constants/carrierPlaceholder';
import { SCREENS } from '../../constants/screens';
import { COLORS } from '../../constants/theme';
import { useActions } from '../../hooks/useActions';
import { useTypedSelector } from '../../hooks/useTypedSelector';
import { globalStyle } from '../../styles/style';
import { InputField } from '../../ui/InputField';

import { styles } from './PackageForm.styles';

export const PackageForm = () => {
  const navigation = useNavigation();
  const { name: screenName } = useRoute();

  const { addTrackingCode, addPackageTitle } = useActions();
  const { trackingCode, carrier, userTitle } = useTypedSelector(
    (state) => state.packageReducer,
  );

  const handlePressScan = () => {
    navigation.navigate(SCREENS.scanning);
  };

  return (
    <View>
      {screenName === SCREENS.addPackage && (
        <View>
          <View style={styles.field}>
            <InputField
              placeholder='Enter tracking code'
              onChange={addTrackingCode}
              value={trackingCode}
            />
            <Pressable style={styles.iconButton} onPress={handlePressScan}>
              <Image style={globalStyle.icon} source={IMAGES.scanIcon} />
            </Pressable>
          </View>
          <Pressable
            style={styles.field}
            onPress={() => navigation.navigate(SCREENS.carriers)}
          >
            {carrier.readable !== CARRIER_PLACEHOLDER && (
              <Image
                style={styles.carrierIcon}
                source={{ uri: carrier.logo }}
              />
            )}
            <Text style={styles.textField}>{carrier.readable}</Text>
            <View style={styles.iconButton}>
              <Image style={globalStyle.arrowIcon} source={IMAGES.nextIcon} />
            </View>
          </Pressable>
        </View>
      )}
      <View style={styles.field}>
        <InputField
          onChange={addPackageTitle}
          value={userTitle}
          placeholder='Title'
          placeholderTextColor={COLORS.gray}
        />
      </View>
    </View>
  );
};
