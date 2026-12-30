import { useEffect, useMemo, useState } from 'react';
import {
	FlatList,
	View,
	StyleSheet,
	TouchableOpacity,
	Text,
	Pressable,
	Image,
	Platform,
} from 'react-native';
import { ImageBackground } from '../ui/ImageBackground';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Header } from '../components/Header';
import { IMAGES } from '../../assets/images';
import { globalStyle } from '../styles/style';
import { MainButton } from '../ui/MainButton';
import { FontSizeValue } from '../enum/theme/fontSize';
import { Screen } from './Screens';
import { Colors } from '../enum/theme/color';
import { RootStackParamList } from '../navigation/Navigator';
import { useAuth } from '../hooks/useAuth';
import { useBooleanState } from '../hooks/useBooleanState';
import { useActions } from '../hooks/useActions';
import { CARRIER_PLACEHOLDER } from '../constants/carrierPlaceholder';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { PackageStatus } from './PackagesStatuses';
import { Spinner } from '../ui/Spinner';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Offsets } from '../enum/theme/offset';
import { Package, STATUSES_MAP } from '../components/Package';
import { formatCarrier } from '../utils/formatCarrier';

const tabs = [
	{
		status: PackageStatus.All,
	},
	{
		status: PackageStatus.Shipping,
	},
	{
		status: PackageStatus.Delivered,
	},
];

type Props = NativeStackScreenProps<RootStackParamList, Screen.Home>;

export const Home = ({ navigation }: Props) => {
	const { isAuthFinished } = useAuth();
	const [isLoadingPackages, { setIsFalse: finishLoadingPackages }] = useBooleanState(true);

	const { addTrackingCode, addCarrier, addPackageTitle } = useActions();
	const { packages } = useTypedSelector((state) => state.packagesReducer);
	const { carriers } = useTypedSelector((state) => state.carriersReducer);
	const [status, setStatus] = useState(PackageStatus.All);
	const { fetchPackages, fetchCarriers } = useActions();

	useEffect(() => {
		if (!isAuthFinished) return;

		const loadPackages = async () => {
			try {
				await fetchPackages();
			} catch (error) {
				console.error('Unable to load packages:', error);
			} finally {
				finishLoadingPackages();
			}
		};
		loadPackages();
		fetchCarriers();
	}, [isAuthFinished]);

	const filteredPackages = useMemo(() => {
		return packages?.filter(
			(item) =>
				STATUSES_MAP[item.status] === status || status === PackageStatus.All,
		);
	}, [packages, status]);

	const handlePress = () => {
		navigation.navigate(Screen.AddPackage);
		addTrackingCode('');
		addCarrier({
			title: '',
			readable: CARRIER_PLACEHOLDER,
			logo: '',
			siteUrl: '',
		});
		addPackageTitle('');
	};

	if (isLoadingPackages) {
		return <Spinner />;
	}

	return (
		<View style={globalStyle.appContainer}>
			<ImageBackground source={IMAGES.bgMain} style={globalStyle.appBg}>
				<Header navigation={navigation} />
				<View style={styles.main}>
					{packages.length > 0 ? (
						<View style={styles.mainContainer}>
							<View style={styles.containerTab}>
								<View style={styles.listTab}>
									{tabs.map((event, index) => (
										<TouchableOpacity
											style={[
												styles.buttonTab,
												status === event.status && styles.activeButtonTab,
												index === 0 && styles.noSeparator,
											]}
											onPress={() => setStatus(event.status)}
											key={event.status}
										>
											<Text
												style={[
													styles.textTab,
													status === event.status && styles.activeTextTab,
												]}
											>
												{event.status}
											</Text>
											<View style={styles.separatorButton} />
										</TouchableOpacity>
									))}
								</View>
							</View>
							<FlatList
								data={filteredPackages}
								renderItem={({ item }) => (
									<Pressable
										onPress={() =>
											navigation.navigate(Screen.TrackShipment, { id: item.id })
										}
									>
										<Package
											{...item}
											carrier={formatCarrier(carriers, item)}
										/>
									</Pressable>
								)}
							/>
						</View>
					) : (
						<View style={styles.empty}>
							<Image style={styles.logo} source={IMAGES.logo} />
							<Text style={styles.mainText}>There are no active parcels</Text>
							<Text style={styles.mainText}>
								Use the tracking number to start tracking
							</Text>
							<MainButton
								onPress={handlePress}
								title='Add shipment'
								color={Colors.BLACK}
							/>
						</View>
					)}
				</View>
			</ImageBackground>
		</View>
	);
};

const styles = StyleSheet.create({
	main: {
		flex: 1,
	},
	mainContainer: {
		flex: 1,
	},
	empty: {
		alignItems: 'center',
		marginTop: 128,
	},
	logo: {
		width: 81.5,
		height: 81.08,
		marginBottom: 22,
	},
	mainText: {
		fontWeight: 'normal',
		fontSize: FontSizeValue.S,
		lineHeight: 20,
		letterpacing: -0.5,
		color: Colors.GRAY,
	},
	containerTab: {
		width: '100%',
		justifyContent: 'center',
		marginTop: Platform.OS === 'ios' ? 10 : -18,
		marginBottom: Offsets.M,
	},
	listTab: {
		height: 30,
		...globalStyle.flexRowCenter,
		borderWidth: 0.5,
		borderRadius: BorderRadiuses.Button,
		borderColor: Colors.BACKGROUND_COLOR_WHITE_OPACITY50,
		backgroundColor: Colors.BACKGROUND_COLOR_WHITE_OPACITY50,
	},
	textTab: {
		fontSize: FontSizeValue.XS,
		lineHeight: 20,
		letterSpacing: -0.08,
		color: Colors.BLACK,
	},
	activeTextTab: {
		color: Colors.WHITE,
	},
	buttonTab: {
		minWidth: '33.3%',
		flexDirection: 'row',
		justifyContent: 'center',
		borderLeftWidth: 0.5,
		borderRadius: 0.5,
		borderLeftColor: Colors.GRAY,
	},
	activeButtonTab: {
		paddingVertical: 2,
		borderRadius: BorderRadiuses.Button,
		backgroundColor: Colors.BLACK,
	},
	separatorButton: {
		backgroundColor: Colors.GRAY,
	},
	noSeparator: {
		borderLeftWidth: 0,
		borderLeftColor: Colors.BACKGROUND_COLOR_WHITE_OPACITY50,
	},
});
