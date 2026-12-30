import {
	View,
	StyleSheet,
	Text,
	TouchableOpacity,
	Alert,
} from 'react-native';
import { ImageBackground } from '../ui/ImageBackground';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { IMAGES } from '../../assets/images';
import { globalStyle } from '../styles/style';
import { Header } from '../navigation/Header';
import { Offsets } from '../enum/theme/offset';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Colors } from '../enum/theme/color';
import { Screen } from './Screens';
import { RootStackParamList } from '../navigation/Navigator';
import { FontSizeValue } from '../enum/theme/fontSize';
import { PackageForm } from '../components/PackageForm';
import { useActions } from '../hooks/useActions';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { CARRIER_PLACEHOLDER } from '../constants/carrierPlaceholder';

type Props = NativeStackScreenProps<RootStackParamList, Screen.AddPackage>;

export const AddPackage = ({ navigation }: Props) => {
	const { createPackage } = useActions();
	const { trackingCode, carrier, userTitle } = useTypedSelector(
		(state) => state.packageReducer,
	);
	const { addTrackingCode, addCarrier, addPackageTitle } = useActions();

	const { packages } = useTypedSelector((state) => state.packagesReducer);

	const buttonDisabled =
		!trackingCode || carrier?.readable === CARRIER_PLACEHOLDER || !userTitle;

	const handleAddPackage = async () => {
		const isDuplicate = packages.some((currentPackage) => currentPackage.trackingCode === trackingCode);

		if (isDuplicate) {
			Alert.alert('Error', 'This tracking code is already added.');
			return;
		}

		createPackage(userTitle, trackingCode, carrier);
		navigation.popToTop();
		addTrackingCode('');
		addCarrier({
			title: '',
			readable: CARRIER_PLACEHOLDER,
			siteUrl: '',
			logo: '',
		});
		addPackageTitle('');
	}

	return (
		<View style={{ flex: 1 }}>
			<ImageBackground source={IMAGES.bgSearch} style={globalStyle.appBg}>
				<Header title='Add package' />
				<View style={styles.container}>
					<View style={styles.main}>
						<PackageForm />
						<TouchableOpacity
							onPress={handleAddPackage}
							style={
								buttonDisabled
									? styles.addButtonDisabled
									: styles.addButtonEnabled
							}
							disabled={buttonDisabled}
						>
							<Text style={styles.addButtonText}>Add</Text>
						</TouchableOpacity>
					</View>
				</View>
			</ImageBackground>
		</View>
	);
};

const addButtonStyles = {
	backgroundColor: Colors.BLACK,
	borderRadius: BorderRadiuses.Button,
	padding: Offsets.M,
	marginTop: Offsets.XS,
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
	},
	main: {
		flex: 1,
		marginTop: Offsets.XS,
	},
	addButtonEnabled: {
		...addButtonStyles,
		opacity: 1,
	},
	addButtonDisabled: {
		...addButtonStyles,
		opacity: 0.6,
	},
	addButtonText: {
		fontSize: FontSizeValue.M,
		lineHeight: 22,
		color: Colors.WHITE,
		textAlign: 'center',
	},
	field: {
		position: 'relative',
		height: 46,
		...globalStyle.flexRowCenter,
		backgroundColor: Colors.WHITE,
		borderRadius: BorderRadiuses.Button,
		marginBottom: Offsets.L,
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
