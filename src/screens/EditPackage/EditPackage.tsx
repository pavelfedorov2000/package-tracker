import { View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { showMessage } from 'react-native-flash-message';

import { IMAGES } from '../../../assets/images';
import { PackageForm } from '../../components/PackageForm';
import { FLASH_MESSAGES } from '../../constants/flashMessages';
import { SCREENS } from '../../constants/screens';
import { COLORS } from '../../constants/theme';
import { useActions } from '../../hooks/useActions';
import { useBooleanState } from '../../hooks/useBooleanState';
import { useTypedSelector } from '../../hooks/useTypedSelector';
import { Header } from '../../navigation/Header';
import { RootStackParamList } from '../../navigation/types';
import { globalStyle } from '../../styles/style';
import { ImageBackground } from '../../ui/ImageBackground';

import { styles } from './EditPackage.styles';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof SCREENS.editPackage
>;

export const EditPackage = ({ route, navigation }: Props) => {
  const { updatePackage } = useActions();
  const { id } = route.params;

  const { userTitle, trackingCode } = useTypedSelector(
    (state) => state.packageReducer,
  );

  const [
    isSubmitting,
    { setIsTrue: startSubmitting, setIsFalse: finishSubmitting },
  ] = useBooleanState();

  const handleEditPackage = async () => {
    if (isSubmitting) return;

    startSubmitting();
    const isSaved = await updatePackage(id, userTitle, trackingCode);
    finishSubmitting();

    if (!isSaved) return;

    showMessage({
      message: FLASH_MESSAGES.saved,
      type: 'default',
      backgroundColor: COLORS.grayOpacity10,
      color: COLORS.black,
    });

    // The user could leave the screen while the request was in progress
    if (navigation.isFocused()) {
      navigation.goBack();
    }
  };

  return (
    <View style={globalStyle.screen}>
      <ImageBackground source={IMAGES.bgSearch} style={globalStyle.appBg}>
        <Header
          title='Edit Shipment'
          textButton='Save'
          onPressTextButton={handleEditPackage}
        />
        <View style={styles.container}>
          <View style={styles.main}>
            <PackageForm />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};
