import { View } from 'react-native';

import { useEditPackage } from '@features/edit-package';
import { TitleField, usePackageForm } from '@features/package-form';
import { EDIT_PACKAGE_TEXTS } from './constants';

import { Header, ImageBackground } from '@shared/ui';
import { SCREENS, TScreenProps } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './EditPackage.styles';

export const EditPackage = ({
  route,
  navigation,
}: TScreenProps<typeof SCREENS.editPackage>) => {
  const { id } = route.params;
  const { userTitle } = usePackageForm();
  const { savePackage } = useEditPackage(() => {
    // The user could leave the screen while the request was in progress
    if (navigation.isFocused()) {
      navigation.goBack();
    }
  });

  return (
    <View style={globalStyle.screen}>
      <ImageBackground source={IMAGES.bgSearch} style={globalStyle.appBg}>
        <Header
          title={EDIT_PACKAGE_TEXTS.title}
          textButton={EDIT_PACKAGE_TEXTS.save}
          onPressTextButton={() => savePackage(id, userTitle)}
        />
        <View style={styles.container}>
          <View style={styles.main}>
            <TitleField />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};
