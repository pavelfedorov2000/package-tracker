import { SCREENS } from '../constants/screens';

export type RootStackParamList = {
  [SCREENS.home]: undefined;
  [SCREENS.search]: undefined;
  [SCREENS.scanning]: undefined;
  [SCREENS.addPackage]: undefined;
  [SCREENS.settings]: undefined;
  [SCREENS.carriers]: undefined;
  [SCREENS.trackShipment]: { id: string };
  [SCREENS.editPackage]: { id: string };
};
