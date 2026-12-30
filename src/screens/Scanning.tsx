import { BarCodeScanner } from 'expo-barcode-scanner';
import { useEffect } from 'react';
import {
	Pressable,
	StyleSheet,
	View,
	Text,
	Image,
	ImageBackground,
	Alert,
} from 'react-native';
import { IMAGES } from '../../assets/images';
import { Colors } from '../enum/theme/color';
import { FontSizeValue } from '../enum/theme/fontSize';
import { globalStyle } from '../styles/style';
import { NavigationProp, ParamListBase } from '@react-navigation/core';
import { useBooleanState } from '../hooks/useBooleanState';
import { useActions } from '../hooks/useActions';
import { BarCode } from '../interfaces/BarCode';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Props {
	navigation: NavigationProp<ParamListBase>;
}

const GRANTED = 'granted';

enum CameraPermission {
	CameraPermissionPreference = 'cameraPermissionPreference'
}

enum Preference {
	OnlyThisTime = 'onlyThisTime',
	WhileUsingApp = 'whileUsingApp',
	Deny = 'Deny'
}

const PreferenceLabel = {
	[Preference.OnlyThisTime]: 'Only this time',
	[Preference.WhileUsingApp]: 'While using this app',
	[Preference.Deny]: 'Deny',
}

export const Scanning = ({ navigation }: Props) => {
	const [isPermissionGranted, { setIsTrue: grantPermission, setIsFalse: denyPermission }] = useBooleanState();
	const [isScanning, { setIsTrue: startScanning, setIsFalse: stopScanning }] = useBooleanState();
	const [isAlertVisible, { setIsFalse: hideAlert }] = useBooleanState(true);

	const { setScanData } = useActions();

	useEffect(() => {
		requestCameraPermission();
	}, []);

	useEffect(() => {
		const checkPermissionPreference = async () => {
			const preference = await AsyncStorage.getItem(CameraPermission.CameraPermissionPreference);
			if (preference === Preference.WhileUsingApp) {
				startScanning();
				hideAlert();
			}
		};
		checkPermissionPreference();
	}, []);

	const requestCameraPermission = async () => {
		try {
			const { status } = await BarCodeScanner.requestPermissionsAsync();

			if (status === GRANTED) {
				grantPermission();
				startScanning();
			} else {
				denyPermission();
				requestPermissionAlert();
			}
		} catch (error) {
			denyPermission();
		}
	};

	const handleBarCodeScanned = ({ data }: BarCode) => {
		try {
			const parsedData = JSON.parse(data);
			setScanData(parsedData);
			navigation.goBack();
		} catch (error) {
			console.error('Unable to parse string:', error);
		}
		stopScanning();
	};

	const requestPermissionAlert = async () => {
		const preference = await AsyncStorage.getItem(CameraPermission.CameraPermissionPreference);

		if (preference === Preference.WhileUsingApp) {
			startScanning();
			hideAlert();
			return;
		}

		Alert.alert(
			'Permission Required',
			'Please grant camera permission to scan',
			[
				{
					text: PreferenceLabel[Preference.Deny],
					onPress: () => {
						stopScanning();
						denyPermission();
						navigation.goBack();
					},
					style: "cancel"
				},
				{
					text: PreferenceLabel[Preference.OnlyThisTime],
					onPress: async () => {
						await AsyncStorage.setItem(CameraPermission.CameraPermissionPreference, Preference.OnlyThisTime);
						const { status } = await BarCodeScanner.requestPermissionsAsync();
						if (status === GRANTED) {
							grantPermission();
							startScanning();
						}
					}
				},
				{
					text: PreferenceLabel[Preference.WhileUsingApp],
					onPress: async () => {
						await AsyncStorage.setItem(CameraPermission.CameraPermissionPreference, Preference.WhileUsingApp);
						hideAlert();
					}
				},
			],
			{ cancelable: false }
		);
	};

	return (
		<View style={styles.container}>
			<ImageBackground source={IMAGES.scanning} style={styles.inner}>
				<Pressable
					style={globalStyle.closeIcon}
					onPress={() => navigation.goBack()}
				>
					<Image source={IMAGES.close} style={styles.closeIcon} />
				</Pressable>
				<View style={styles.scanWrapper}>
					<View style={styles.barCodeWrapper}>
						<BarCodeScanner
							style={styles.barCode}
							onBarCodeScanned={handleBarCodeScanned}
						/>
					</View>
					<Text style={styles.scanText}>Scanning...</Text>
				</View>
			</ImageBackground>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		...globalStyle.appContainer,
	},
	inner: {
		...globalStyle.appBg,
		justifyContent: 'center'
	},
	head: {
		flex: 1,
		...globalStyle.flexRowCenter,
		justifyContent: 'flex-end',
		marginTop: 46,
		marginBottom: 116
	},
	closeIcon: {
		width: '100%',
		height: '100%'
	},
	scanWrapper: {
		alignItems: 'center',
		textAlign: 'center'
	},
	scanText: {
		fontSize: FontSizeValue.S,
		lineHeight: 20,
		color: Colors.WHITE,
		letterSpacing: -0.5,
		textAlign: 'center',
		marginTop: 30
	},
	barCodeWrapper: {
		width: 260,
		height: 260,
		marginBottom: 40
	},
	barCode: {
		width: '100%',
		height: '100%'
	}
});