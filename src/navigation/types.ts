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

/** Types `useNavigation` and `useRoute` without passing the param list every time. */
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-interface
    interface RootParamList extends RootStackParamList {}
  }
}
