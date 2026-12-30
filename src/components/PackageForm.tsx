import { View, Image, StyleSheet, Text, Pressable, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { IMAGES } from '../../assets/images';
import { globalStyle } from '../styles/style';
import { Offsets } from '../enum/theme/offset';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Colors } from '../enum/theme/color';
import { InputField } from '../ui/InputField';
import { Screen } from '../screens/Screens';
import { useActions } from '../hooks/useActions';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { CARRIER_PLACEHOLDER } from '../constants/carrierPlaceholder';
import { FontSizeValue } from '../enum/theme/fontSize';

export const PackageForm = () => {
	const navigation = useNavigation();
	const navigationRoutes = navigation.getState().routes;
	const screenName = navigationRoutes[navigationRoutes.length - 1].name;

	const { addTrackingCode, addPackageTitle, setScanData } = useActions();
	const { trackingCode, carrier, userTitle } = useTypedSelector(
		(state) => state.packageReducer,
	);
	const { scanData } = useTypedSelector((state) => state.scannerReducer);

	const handlePressScan = () => {
		navigation.navigate(Screen.Scanning);
	}

	const handleInputChange = (value: string) => {
		if (scanData) {
			setScanData({ value: '' });
		}
		addTrackingCode(value);
	}

	return (
		<View>
			{screenName === Screen.AddPackage ?
				<View>
					<View style={styles.field}>
						<InputField style={styles.codeTitle} placeholder='Enter tracking code' onChange={handleInputChange} value={trackingCode || (scanData && scanData.value)} isScanned />
						<Pressable style={styles.iconButton} onPress={handlePressScan}>
							<Image style={globalStyle.icon} source={IMAGES.scanIcon} />
						</Pressable>
					</View>
					<Pressable style={styles.field} onPress={() => navigation.navigate(Screen.Carriers)}>
						{carrier?.readable !== CARRIER_PLACEHOLDER ? <Image style={styles.carrierIcon} source={{ uri: carrier?.logo }} /> : null}
						<Text style={styles.textField}>{carrier?.readable}</Text>
						<View style={styles.iconButton}>
							<Image style={globalStyle.arrowIcon} source={IMAGES.nextIcon} />
						</View>
					</Pressable>
				</View>
				: null
			}
			<View style={styles.field}>
				<InputField onChange={addPackageTitle} value={userTitle} placeholder='Title' placeholderTextColor={Colors.GRAY} />
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	field: {
		position: 'relative',
		height: 46,
		...globalStyle.flexRowCenter,
		backgroundColor: Colors.WHITE,
		borderRadius: BorderRadiuses.Button,
		marginBottom: Offsets.L,
	},
	codeTitle: {
		fontWeight: 'normal',
		fontSize: FontSizeValue.M,
		lineHeight: 22,
		letterSpacing: -0.408,
		color: Colors.GRAY,
	},
	carrierIcon: {
		...globalStyle.icon,
		marginRight: Offsets.S,
		marginLeft: Offsets.M,
	},
	textField: {
		fontSize: 16,
		lineHeight: 22,
		color: Colors.BLACK,
		paddingLeft: Offsets.S,
		paddingRight: 40,
	},
	iconButton: {
		...globalStyle.absoluteFull,
		right: 0,
		justifyContent: 'center',
		paddingHorizontal: Offsets.M,
	},
});
