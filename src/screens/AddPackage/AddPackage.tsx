import { View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { CreatePackageButton } from '@features/create-package';
import {
  TitleField,
  TrackingFields,
  usePackageForm,
  usePackageFormActions,
} from '@features/package-form';

import { Header, ImageBackground } from '@shared/ui';
import { SCREENS, TRootStackParamList } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './AddPackage.styles';

type Props = NativeStackScreenProps<
  TRootStackParamList,
  typeof SCREENS.addPackage
>;

export const AddPackage = ({ navigation }: Props) => {
  const packageForm = usePackageForm();
  const { resetPackageForm } = usePackageFormActions();

  const handleCreateSuccess = () => {
    // The user could leave the screen while the request was in progress
    if (!navigation.isFocused()) return;

    navigation.popToTop();
    resetPackageForm();
  };

  return (
    <View style={globalStyle.screen}>
      <ImageBackground source={IMAGES.bgSearch} style={globalStyle.appBg}>
        <Header title='Add package' />
        <View style={styles.container}>
          <View style={styles.main}>
            <TrackingFields
              onPressScan={() => navigation.navigate(SCREENS.scanning)}
              onPressCarrier={() => navigation.navigate(SCREENS.carriers)}
            />
            <TitleField />
            <CreatePackageButton
              {...packageForm}
              onSuccess={handleCreateSuccess}
            />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};
