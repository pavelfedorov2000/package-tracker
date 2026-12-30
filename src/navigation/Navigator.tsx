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
import { Screen } from '../screens/Screens';

export type RootStackParamList = {
    [Screen.Home]: {
        icon: string;
        userTitle: string;
        trackingCode: string;
        carrier: string;
        updatedAt: string;
        status: string;
    };
    [Screen.Search]: {
        icon: string;
        userTitle: string;
        trackingCode: string;
        carrier: string;
        updatedAt: string;
        status: string;
    };
    [Screen.Scanning]: undefined;
    [Screen.AddPackage]: undefined;
    [Screen.Settings]: undefined;
    [Screen.Carriers]: undefined;
    [Screen.TrackShipment]: {
        id: string;
        userTitle: string;
        trackingCode: string;
        carrier: string;
    };
    [Screen.EditPackage]: {
        id: string;
        userTitle: string;
        trackingCode: string;
        carrier: string;
    };
};

const RootStack = createNativeStackNavigator<RootStackParamList>();

export const Navigator = () => {
    return (
        <RootStack.Navigator initialRouteName={Screen.Home}>
            <RootStack.Group
                screenOptions={{
                    headerShown: false,
                }}
            >
                <RootStack.Screen name={Screen.Home} component={Home} />
                <RootStack.Screen
                    name={Screen.Search}
                    component={Search}
                    options={{
                        headerBackTitle: 'Cancel',
                    }}
                />
                <RootStack.Screen
                    name={Screen.Settings}
                    component={Settings}
                    options={{
                        headerBackTitle: 'Settings',
                    }}
                />
                <RootStack.Screen name={Screen.AddPackage} component={AddPackage} />
                <RootStack.Screen name={Screen.Scanning} component={Scanning} />
                <RootStack.Screen name={Screen.Carriers} component={Carriers} />
                <RootStack.Screen
                    name={Screen.TrackShipment}
                    component={TrackShipment}
                />
                <RootStack.Screen name={Screen.EditPackage} component={EditPackage} />
            </RootStack.Group>
        </RootStack.Navigator>
    );
};
