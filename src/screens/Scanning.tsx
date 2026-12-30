import {
  BarcodeScanningResult,
  CameraView,
  useCameraPermissions,
} from 'expo-camera';
import { useEffect, useRef } from 'react';
import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ImageBackground } from '../ui/ImageBackground';
import { IMAGES } from '../../assets/images';
import { SCANNER_BARCODE_TYPES, SCANNER_TEXTS } from '../constants/scanner';
import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../constants/theme';
import { useActions } from '../hooks/useActions';
import { useBooleanState } from '../hooks/useBooleanState';
import { RootStackParamList } from '../navigation/Navigator';
import { globalStyle } from '../styles/style';
import { getScannedTrackingCode } from '../utils/getScannedTrackingCode';
import { SCREENS } from '../constants/screens';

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

const styles = StyleSheet.create({
  inner: {
    ...globalStyle.appBg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 30,
  },
  closeIcon: {
    width: '100%',
    height: '100%',
  },
  camera: {
    width: 260,
    height: 260,
  },
  text: {
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    color: COLORS.white,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  button: {
    paddingVertical: OFFSETS.m,
    paddingHorizontal: OFFSETS.xl,
    borderRadius: BORDER_RADIUSES.button,
    backgroundColor: COLORS.white,
  },
});
