import { View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { PackageForm } from '../../components/PackageForm';
import { FLASH_MESSAGES } from '../../constants/flashMessages';
import { useActions } from '../../hooks/useActions';
import { useTypedSelector } from '../../hooks/useTypedSelector';

import { Header, ImageBackground } from '@shared/ui';
import { showInfoMessage } from '@shared/lib';
import { useBooleanState } from '@shared/hooks';
import { SCREENS, TRootStackParamList } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './EditPackage.styles';

type Props = NativeStackScreenProps<
  TRootStackParamList,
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

    showInfoMessage(FLASH_MESSAGES.saved);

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
