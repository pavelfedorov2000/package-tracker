import { Image, ImageURISource } from 'react-native';

import { CarrierResponse } from '../../interfaces/CarrierResponse';

import { IMAGES } from '@shared/assets';

// Metro gives { uri } on web and an asset id on native
const getImageUri = (source: ImageURISource | number) =>
  typeof source === 'number'
    ? Image.resolveAssetSource(source)?.uri ?? ''
    : source.uri ?? '';

export const MOCK_CARRIERS: CarrierResponse[] = [
  {
    string: 'DHLExpress',
    readable: 'DHL Express',
    logo: getImageUri(IMAGES.dhl),
    siteUrl: 'https://www.dhl.com',
  },
  {
    string: 'FedEx',
    readable: 'FedEx',
    logo: getImageUri(IMAGES.fedex),
    siteUrl: 'https://www.fedex.com',
  },
  {
    string: 'UPS',
    readable: 'UPS',
    logo: getImageUri(IMAGES.ups),
    siteUrl: 'https://www.ups.com',
  },
  {
    string: 'Cainiao',
    readable: 'Cainiao',
    logo: getImageUri(IMAGES.cainiao),
    siteUrl: 'https://global.cainiao.com',
  },
];
