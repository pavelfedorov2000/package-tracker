import { NavigationContainer } from '@react-navigation/native';
import FlashMessage from 'react-native-flash-message';
import { Provider } from 'react-redux';

import { setupMocks } from './mocks';
import { Navigator } from './navigation';
import { store } from './store';

import { globalStyle } from '@shared/styles';

setupMocks();

export const App = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Navigator />
        <FlashMessage position='bottom' style={globalStyle.flash} />
      </NavigationContainer>
    </Provider>
  );
};
