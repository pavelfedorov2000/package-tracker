import { View, Image, StyleSheet, Text, Pressable, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { IMAGES } from '../../assets/images';
import { globalStyle } from '../styles/style';
import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../constants/theme';
import { InputField } from '../ui/InputField';
import { SCREENS } from '../constants/screens';
import { useActions } from '../hooks/useActions';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { CARRIER_PLACEHOLDER } from '../constants/carrierPlaceholder';

export const PackageForm = () => {
  const navigation = useNavigation();
  const navigationRoutes = navigation.getState().routes;
  const screenName = navigationRoutes[navigationRoutes.length - 1].name;

  const { addTrackingCode, addPackageTitle } = useActions();
  const { trackingCode, carrier, userTitle } = useTypedSelector(
    (state) => state.packageReducer,
  );

  const handlePressScan = () => {
    navigation.navigate(SCREENS.scanning);
  };

  return (
    <View>
      {screenName === SCREENS.addPackage ? (
        <View>
          <View style={styles.field}>
            <InputField
              style={styles.codeTitle}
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
            {carrier?.readable !== CARRIER_PLACEHOLDER ? (
              <Image
                style={styles.carrierIcon}
                source={{ uri: carrier?.logo }}
              />
            ) : null}
            <Text style={styles.textField}>{carrier?.readable}</Text>
            <View style={styles.iconButton}>
              <Image style={globalStyle.arrowIcon} source={IMAGES.nextIcon} />
            </View>
          </Pressable>
        </View>
      ) : null}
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

const styles = StyleSheet.create({
  field: {
    position: 'relative',
    height: 46,
    ...globalStyle.flexRowCenter,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUSES.button,
    marginBottom: OFFSETS.l,
  },
  codeTitle: {
    fontWeight: 'normal',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.408,
    color: COLORS.gray,
  },
  carrierIcon: {
    ...globalStyle.icon,
    marginRight: OFFSETS.s,
    marginLeft: OFFSETS.m,
  },
  textField: {
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.black,
    paddingLeft: OFFSETS.s,
    paddingRight: 40,
  },
  iconButton: {
    ...globalStyle.absoluteFull,
    right: 0,
    justifyContent: 'center',
    paddingHorizontal: OFFSETS.m,
  },
});
