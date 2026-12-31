import { Image, ImageURISource } from 'react-native';

import cainiao from '../../../assets/images/cainiao.png';
import dhl from '../../../assets/images/dhl.png';
import fedex from '../../../assets/images/fedex.png';
import ups from '../../../assets/images/ups.png';
import { CarrierResponse } from '../../interfaces/CarrierResponse';

// Metro gives { uri } on web and an asset id on native
const getImageUri = (source: ImageURISource | number) =>
  typeof source === 'number'
    ? Image.resolveAssetSource(source)?.uri ?? ''
    : source.uri ?? '';

export const MOCK_CARRIERS: CarrierResponse[] = [
  {
    string: 'DHLExpress',
    readable: 'DHL Express',
    logo: getImageUri(dhl),
    siteUrl: 'https://www.dhl.com',
  },
  {
    string: 'FedEx',
    readable: 'FedEx',
    logo: getImageUri(fedex),
    siteUrl: 'https://www.fedex.com',
  },
  {
    string: 'UPS',
    readable: 'UPS',
    logo: getImageUri(ups),
    siteUrl: 'https://www.ups.com',
  },
  {
    string: 'Cainiao',
    readable: 'Cainiao',
    logo: getImageUri(cainiao),
    siteUrl: 'https://global.cainiao.com',
  },
];
