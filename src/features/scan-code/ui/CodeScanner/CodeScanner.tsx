import { useEffect, useRef } from 'react';
import { Linking, Pressable, Text } from 'react-native';
import {
  BarcodeScanningResult,
  CameraView,
  useCameraPermissions,
} from 'expo-camera';

import { getIsTrackingCode, getScannedTrackingCode } from '../../lib';
import { TCodeScannerProps } from './CodeScanner.props';
import { SCANNER_BARCODE_TYPES, SCANNER_TEXTS } from './constants';

import { useBooleanState } from '@shared/hooks';

import { globalStyle } from '@shared/styles';
import { styles } from './CodeScanner.styles';

export const CodeScanner = ({ onScan }: TCodeScannerProps) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [isCameraUnavailable, { setIsTrue: showCameraUnavailable }] =
    useBooleanState();
  const [isInvalidCode, { setIsTrue: showInvalidCode }] = useBooleanState();
  // The camera can report the same code several times before the screen closes
  const isCodeHandledRef = useRef(false);

  const isPermissionUndetermined = permission?.status === 'undetermined';

  useEffect(() => {
    if (isPermissionUndetermined) {
      requestPermission();
    }
  }, [isPermissionUndetermined, requestPermission]);

  const handleBarcodeScanned = ({ data }: BarcodeScanningResult) => {
    const trackingCode = getScannedTrackingCode(data);

    if (isCodeHandledRef.current) return;

    if (!getIsTrackingCode(trackingCode)) {
      showInvalidCode();
      return;
    }

    isCodeHandledRef.current = true;
    onScan(trackingCode);
  };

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
      <Text style={styles.text}>
        {isInvalidCode ? SCANNER_TEXTS.invalidCode : SCANNER_TEXTS.scanning}
      </Text>
    </>
  );
};
