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
import { ImageBackground } from '../ui/ImageBackground';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { IMAGES } from '../../assets/images';
import { SCANNER_BARCODE_TYPES, SCANNER_TEXTS } from '../constants/scanner';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Colors } from '../enum/theme/color';
import { FontSizeValue } from '../enum/theme/fontSize';
import { Offsets } from '../enum/theme/offset';
import { useActions } from '../hooks/useActions';
import { useBooleanState } from '../hooks/useBooleanState';
import { RootStackParamList } from '../navigation/Navigator';
import { globalStyle } from '../styles/style';
import { getScannedTrackingCode } from '../utils/getScannedTrackingCode';
import { Screen } from './Screens';

type Props = NativeStackScreenProps<RootStackParamList, Screen.Scanning>;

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
    fontSize: FontSizeValue.S,
    lineHeight: 20,
    color: Colors.WHITE,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  button: {
    paddingVertical: Offsets.M,
    paddingHorizontal: Offsets.XL,
    borderRadius: BorderRadiuses.Button,
    backgroundColor: Colors.WHITE,
  },
});
