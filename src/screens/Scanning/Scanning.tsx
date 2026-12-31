import { useEffect, useRef } from 'react';
import { Image, Linking, Pressable, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  BarcodeScanningResult,
  CameraView,
  useCameraPermissions,
} from 'expo-camera';

import { IMAGES } from '../../../assets/images';
import { SCANNER_BARCODE_TYPES, SCANNER_TEXTS } from '../../constants/scanner';
import { SCREENS } from '../../constants/screens';
import { useActions } from '../../hooks/useActions';
import { useBooleanState } from '../../hooks/useBooleanState';
import { RootStackParamList } from '../../navigation/types';
import { globalStyle } from '../../styles/style';
import { ImageBackground } from '../../ui/ImageBackground';
import { getScannedTrackingCode } from '../../utils/getScannedTrackingCode';

import { styles } from './Scanning.styles';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof SCREENS.scanning
>;

export const Scanning = ({ navigation }: Props) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [isCameraUnavailable, { setIsTrue: showCameraUnavailable }] =
    useBooleanState();
  // The camera can report the same code several times before the screen closes
  const isCodeHandledRef = useRef(false);
  const { addTrackingCode } = useActions();

  const isPermissionUndetermined = permission?.status === 'undetermined';

  useEffect(() => {
    if (isPermissionUndetermined) {
      requestPermission();
    }
  }, [isPermissionUndetermined, requestPermission]);

  const handleBarcodeScanned = ({ data }: BarcodeScanningResult) => {
    const trackingCode = getScannedTrackingCode(data);

    if (isCodeHandledRef.current || !trackingCode) return;

    isCodeHandledRef.current = true;
    addTrackingCode(trackingCode);
    navigation.goBack();
  };

  const renderContent = () => {
    if (!permission || isPermissionUndetermined) {
      return null;
    }

    if (!permission.granted) {
      return (
        <>
          <Text style={styles.text}>{SCANNER_TEXTS.noPermission}</Text>
          <Pressable
            style={styles.button}
            onPress={() =>
              permission.canAskAgain
                ? requestPermission()
                : Linking.openSettings()
            }
          >
            <Text style={globalStyle.buttonText}>
              {permission.canAskAgain
                ? SCANNER_TEXTS.allowCamera
                : SCANNER_TEXTS.openSettings}
            </Text>
          </Pressable>
        </>
      );
    }

    if (isCameraUnavailable) {
      return <Text style={styles.text}>{SCANNER_TEXTS.cameraUnavailable}</Text>;
    }

    return (
      <>
        <CameraView
          style={styles.camera}
          barcodeScannerSettings={{ barcodeTypes: SCANNER_BARCODE_TYPES }}
          onBarcodeScanned={handleBarcodeScanned}
          onMountError={showCameraUnavailable}
        />
        <Text style={styles.text}>{SCANNER_TEXTS.scanning}</Text>
      </>
    );
  };

  return (
    <View style={globalStyle.appContainer}>
      <ImageBackground source={IMAGES.scanning} style={styles.inner}>
        <Pressable style={globalStyle.closeIcon} onPress={navigation.goBack}>
          <Image source={IMAGES.close} style={styles.closeIcon} />
        </Pressable>
        {renderContent()}
      </ImageBackground>
    </View>
  );
};
