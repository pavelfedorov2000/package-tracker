import { Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { IMAGES } from '../../../assets/images';
import { PackageForm } from '../../components/PackageForm';
import { CARRIER_PLACEHOLDER } from '../../constants/carrierPlaceholder';
import { ERROR_MESSAGES } from '../../constants/errorMessages';
import { SCREENS } from '../../constants/screens';
import { useActions } from '../../hooks/useActions';
import { useBooleanState } from '../../hooks/useBooleanState';
import { useTypedSelector } from '../../hooks/useTypedSelector';
import { Header } from '../../navigation/Header';
import { RootStackParamList } from '../../navigation/types';
import { globalStyle } from '../../styles/style';
import { ImageBackground } from '../../ui/ImageBackground';
import { showErrorMessage } from '../../utils/showErrorMessage';

import { styles } from './AddPackage.styles';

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
