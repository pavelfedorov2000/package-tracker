import { Image, Pressable, View } from 'react-native';

import { usePackageFormActions } from '@features/package-form';
import { CodeScanner } from '@features/scan-code';

import { ImageBackground } from '@shared/ui';
import { SCREENS, TScreenProps } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './Scanning.styles';

export const Scanning = ({
  navigation,
}: TScreenProps<typeof SCREENS.scanning>) => {
  const { setTrackingCode } = usePackageFormActions();

  const handleScan = (trackingCode: string) => {
    setTrackingCode(trackingCode);
    navigation.goBack();
  };

  return (
    <View style={globalStyle.appContainer}>
      <ImageBackground source={IMAGES.scanning} style={styles.inner}>
        <Pressable style={globalStyle.closeIcon} onPress={navigation.goBack}>
          <Image source={IMAGES.close} style={styles.closeIcon} />
        </Pressable>
        <CodeScanner onScan={handleScan} />
      </ImageBackground>
    </View>
  );
};
