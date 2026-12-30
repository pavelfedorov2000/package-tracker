import { useEffect } from 'react';
import messaging from '@react-native-firebase/messaging';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useConfigureNotifications = () => {
	useEffect(() => {
		const requestUserPermission = async () => {
			const authStatus = await messaging().requestPermission();
			const enabled =
				authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
				authStatus === messaging.AuthorizationStatus.PROVISIONAL;
			if (!enabled) {
				console.log('Failed token status:', authStatus);
			}
			return enabled;
		};

		const checkPermission = async () => {
			const enabled = await requestUserPermission();
			if (enabled) {
				messaging()
					.getToken()
					.then((token) => {
						AsyncStorage.setItem('token', token);
					});
			}
		};
		checkPermission();

		messaging()
			.getInitialNotification()
			.then(async (remoteMessage) => {
				if (remoteMessage) {
					console.log(
						'Notification caused app to open from quit state:',
						remoteMessage.notification,
					);
				}
			});

		messaging().onNotificationOpenedApp((remoteMessage) => {
			console.log(
				'Notification caused app to open from background state:',
				remoteMessage.notification,
			);
		});

		messaging().setBackgroundMessageHandler(async remoteMessage => {
			console.log('Message handled in the background!', remoteMessage);
		});

		const unsubscribe = messaging().onMessage(async (remoteMessage) => {
			console.log('test')
				Alert.alert(
				'A new FCM message arrived!',
				remoteMessage.notification?.body,
			)
			
		});

		return unsubscribe;
	}, []);
};