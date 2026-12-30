import { NavigationContainer } from '@react-navigation/native';
import FlashMessage from 'react-native-flash-message';
import { Provider } from 'react-redux';
import { Navigator } from './src/navigation/Navigator';
import { store } from './src/redux/store';
import { globalStyle } from './src/styles/style';
import { useConfigureNotifications } from './src/config/useConfigureNotifications';

export default function App() {
	useConfigureNotifications();

	return (
		<Provider store={store}>
			<NavigationContainer>
				<Navigator />
				<FlashMessage position='bottom' style={globalStyle.flash} />
			</NavigationContainer>
		</Provider>
	);
}
