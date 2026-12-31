import { View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useEditPackage } from '@features/edit-package';
import { TitleField, usePackageForm } from '@features/package-form';

import { Header, ImageBackground } from '@shared/ui';
import { SCREENS, TRootStackParamList } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './EditPackage.styles';

type Props = NativeStackScreenProps<
  TRootStackParamList,
  typeof SCREENS.editPackage
>;

export const EditPackage = ({ route, navigation }: Props) => {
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
          title='Edit Shipment'
          textButton='Save'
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
