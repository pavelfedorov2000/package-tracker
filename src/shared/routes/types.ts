import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { SCREENS } from './screens';

export type TRootStackParamList = {
  [SCREENS.home]: undefined;
  [SCREENS.search]: undefined;
  [SCREENS.scanning]: undefined;
  [SCREENS.addPackage]: undefined;
  [SCREENS.settings]: undefined;
  [SCREENS.carriers]: undefined;
  [SCREENS.trackShipment]: { id: string };
  [SCREENS.editPackage]: { id: string };
};

export type TScreenProps<TScreen extends keyof TRootStackParamList> =
  NativeStackScreenProps<TRootStackParamList, TScreen>;
