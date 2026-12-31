import { NavigationContainer } from '@react-navigation/native';
import FlashMessage from 'react-native-flash-message';
import { Provider } from 'react-redux';

import { Navigator } from './src/navigation/Navigator';
import { store } from './src/redux/store';
import { setupMocks } from './src/services/mocks';

import { globalStyle } from '@shared/styles';

setupMocks();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Navigator />
        <FlashMessage position='bottom' style={globalStyle.flash} />
      </NavigationContainer>
    </Provider>
  );
}
