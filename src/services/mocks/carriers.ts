import { Image } from 'react-native';
import cainiao from '../../../assets/images/cainiao.png';
import dhl from '../../../assets/images/dhl.png';
import fedex from '../../../assets/images/fedex.png';
import ups from '../../../assets/images/ups.png';
import { TMockCarrier } from './types';

// The bundler gives a URL string on web and an asset id on native
const getImageUri = (source: string | number) =>
  typeof source === 'string' ? source : Image.resolveAssetSource(source).uri;

export const MOCK_CARRIERS: TMockCarrier[] = [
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
