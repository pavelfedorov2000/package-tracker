import { AndroidMarket } from 'react-native-rate';

export interface RateConfigProps {
  AppleAppID?: string;
  GooglePackageName?: string;
  AmazonPackageName?: string;
  OtherAndroidURL?: string;
  preferredAndroidMarket?: AndroidMarket;
  preferInApp?: boolean;
  openAppStoreIfInAppFails?: boolean;
  inAppDelay?: number;
  fallbackPlatformURL?: string;
}

export interface RateProps {
  rate(
    config: RateConfigProps,
    callback?: (success: boolean, error?: string) => void,
  ): void;
}
