import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  Home,
  AddPackage,
  Scanning,
  Search,
  Carriers,
  TrackShipment,
  EditPackage,
  Settings,
} from '../screens';
import { SCREENS } from '../constants/screens';
import { RootStackParamList } from './types';

const RootStack = createNativeStackNavigator<RootStackParamList>();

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
            headerBackTitle: 'Cancel',
          }}
        />
        <RootStack.Screen
          name={SCREENS.settings}
          component={Settings}
          options={{
            headerBackTitle: 'Settings',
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
