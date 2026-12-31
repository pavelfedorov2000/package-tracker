import { View } from 'react-native';

import { CreatePackageButton } from '@features/create-package';
import {
  TitleField,
  TrackingFields,
  usePackageForm,
  usePackageFormActions,
} from '@features/package-form';
import { ADD_PACKAGE_TEXTS } from './constants';

import { Header, ImageBackground } from '@shared/ui';
import { SCREENS, TScreenProps } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './AddPackage.styles';

export const AddPackage = ({
  navigation,
}: TScreenProps<typeof SCREENS.addPackage>) => {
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
        <Header title={ADD_PACKAGE_TEXTS.title} />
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
