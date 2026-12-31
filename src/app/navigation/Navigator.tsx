import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AddPackage } from '@pages/add-package';
import { Carriers } from '@pages/carriers';
import { EditPackage } from '@pages/edit-package';
import { Home } from '@pages/home';
import { Scanning } from '@pages/scanning';
import { Search } from '@pages/search';
import { Settings } from '@pages/settings';
import { TrackShipment } from '@pages/track-shipment';
import { NAVIGATOR_TEXTS } from './constants';

import { SCREENS, TRootStackParamList } from '@shared/routes';

const RootStack = createNativeStackNavigator<TRootStackParamList>();

export const Navigator = () => {
  return (
    <RootStack.Navigator initialRouteName={SCREENS.home}>
      <RootStack.Group
        screenOptions={{
          headerShown: false,
        }}
      >
        <RootStack.Screen name={SCREENS.home} component={Home} />
        <RootStack.Screen
          name={SCREENS.search}
          component={Search}
          options={{
            headerBackTitle: NAVIGATOR_TEXTS.cancel,
          }}
        />
        <RootStack.Screen
          name={SCREENS.settings}
          component={Settings}
          options={{
            headerBackTitle: NAVIGATOR_TEXTS.settings,
          }}
        />
        <RootStack.Screen name={SCREENS.addPackage} component={AddPackage} />
        <RootStack.Screen name={SCREENS.scanning} component={Scanning} />
        <RootStack.Screen name={SCREENS.carriers} component={Carriers} />
        <RootStack.Screen
          name={SCREENS.trackShipment}
          component={TrackShipment}
        />
        <RootStack.Screen name={SCREENS.editPackage} component={EditPackage} />
      </RootStack.Group>
    </RootStack.Navigator>
  );
};
