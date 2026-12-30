import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ImageBackground } from '../ui/ImageBackground';
import { IMAGES } from '../../assets/images';
import { ERROR_MESSAGES } from '../constants/errorMessages';
import { showErrorMessage } from '../utils/showErrorMessage';
import { globalStyle } from '../styles/style';
import { Header } from '../navigation/Header';
import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../constants/theme';
import { SCREENS } from '../constants/screens';
import { RootStackParamList } from '../navigation/types';
import { PackageForm } from '../components/PackageForm';
import { useActions } from '../hooks/useActions';
import { useBooleanState } from '../hooks/useBooleanState';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { CARRIER_PLACEHOLDER } from '../constants/carrierPlaceholder';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof SCREENS.addPackage
>;

export const AddPackage = ({ navigation }: Props) => {
  const { createPackage } = useActions();
  const { trackingCode, carrier, userTitle } = useTypedSelector(
    (state) => state.packageReducer,
  );
  const { addTrackingCode, addCarrier, addPackageTitle } = useActions();

  const { packages } = useTypedSelector((state) => state.packagesReducer);

  const [
    isSubmitting,
    { setIsTrue: startSubmitting, setIsFalse: finishSubmitting },
  ] = useBooleanState();

  const isButtonDisabled =
    isSubmitting ||
    !trackingCode ||
    carrier?.readable === CARRIER_PLACEHOLDER ||
    !userTitle;

  const handleAddPackage = async () => {
    const isDuplicate = packages.some(
      (currentPackage) => currentPackage.trackingCode === trackingCode,
    );

    if (isDuplicate) {
      showErrorMessage(ERROR_MESSAGES.duplicatePackage);
      return;
    }

    startSubmitting();
    const isCreated = await createPackage(userTitle, trackingCode, carrier);
    finishSubmitting();

    // The user could leave the screen while the request was in progress
    if (!isCreated || !navigation.isFocused()) return;

    navigation.popToTop();
    addTrackingCode('');
    addCarrier({
      title: '',
      readable: CARRIER_PLACEHOLDER,
      siteUrl: '',
      logo: '',
    });
    addPackageTitle('');
  };

  return (
    <View style={globalStyle.screen}>
      <ImageBackground source={IMAGES.bgSearch} style={globalStyle.appBg}>
        <Header title='Add package' />
        <View style={styles.container}>
          <View style={styles.main}>
            <PackageForm />
            <TouchableOpacity
              onPress={handleAddPackage}
              style={
                isButtonDisabled
                  ? styles.addButtonDisabled
                  : styles.addButtonEnabled
              }
              disabled={isButtonDisabled}
            >
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const addButtonStyles = {
  backgroundColor: COLORS.black,
  borderRadius: BORDER_RADIUSES.button,
  padding: OFFSETS.m,
  marginTop: OFFSETS.xs,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  main: {
    flex: 1,
    marginTop: OFFSETS.xs,
  },
  addButtonEnabled: {
    ...addButtonStyles,
    opacity: 1,
  },
  addButtonDisabled: {
    ...addButtonStyles,
    opacity: 0.6,
  },
  addButtonText: {
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    color: COLORS.white,
    textAlign: 'center',
  },
  field: {
    position: 'relative',
    height: 46,
    ...globalStyle.flexRowCenter,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUSES.button,
    marginBottom: OFFSETS.l,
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
