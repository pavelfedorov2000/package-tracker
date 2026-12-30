import { BarcodeType } from 'expo-camera';

export const SCANNER_BARCODE_TYPES: BarcodeType[] = [
  'qr',
  'code128',
  'code39',
  'code93',
  'codabar',
  'itf14',
  'ean13',
  'ean8',
  'upc_a',
  'upc_e',
  'datamatrix',
  'pdf417',
  'aztec',
];

export const SCANNER_TEXTS = {
  scanning: 'Scanning...',
  noPermission:
    'Allow camera access to scan the tracking code. You can also go back and enter it manually.',
  cameraUnavailable:
    'The camera is unavailable. Go back and enter the tracking code manually.',
  allowCamera: 'Allow camera',
  openSettings: 'Open settings',
} as const;
