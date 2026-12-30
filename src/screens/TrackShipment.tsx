import { View, ImageBackground, Text, StyleSheet } from 'react-native';
import { useEffect } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { IMAGES } from '../../assets/images';
import { globalStyle } from '../styles/style';
import { Header } from '../navigation/Header';
import { Offsets } from '../enum/theme/offset';
import { Colors } from '../enum/theme/color';
import { UpdateCard } from '../components/UpdateCard';
import { ShipmentCard } from '../components/ShipmentCard';
import { NotifyButton } from '../components/NotifyButton';
import { Waiting } from '../components/Waiting';
import { EditShipmentModal } from '../components/EditShipmentModal';
import { PackageHistory } from '../components/PackageHistory';
import { RootStackParamList } from '../navigation/Navigator';
import { Screen } from './Screens';
import { Package } from '../interfaces/Package';
import { Popup } from '../components/Popup';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { useBooleanState } from '../hooks/useBooleanState';
import { useActions } from '../hooks/useActions';
import { TrackingStatus } from '../enum/trackingStatus';
import { Dimensions } from 'react-native';
import { CARRIER_PLACEHOLDER } from '../constants/carrierPlaceholder';
import { flashMassage } from '../enum/flashMessage';
import { showMessage } from 'react-native-flash-message';
import { useNavigation } from '@react-navigation/core';

type Props = NativeStackScreenProps<RootStackParamList, Screen.TrackShipment>;

const { height } = Dimensions.get('window');

export const TrackShipment = ({ route }: Props) => {
	const navigation = useNavigation();

	const { packages, loading } = useTypedSelector(
		(state) => state.packagesReducer,
	);

	const { carriers } = useTypedSelector((state) => state.carriersReducer);
	const { fetchCarriers } = useActions();
	const { markDelivered, deletePackage, addTrackingCode, addCarrier, addPackageTitle } = useActions();

	const { id } = route.params;

	const currentPackage: Package = packages?.find((item) => item.id === id);

	const [isExpanded, { toggleState: toggleExpanded, setIsFalse: collapse }] = useBooleanState(
		!currentPackage.userDeliveryMark && currentPackage.status !== TrackingStatus.Delivered,
	);

	const updateCardVisible = currentPackage.trackingDetails.length > 1 && !currentPackage.userDeliveryMark && currentPackage.status !== TrackingStatus.Delivered;

	const [isUpdatesNotifyVisible, { setIsFalse: closeUpdatesNotify }] = useBooleanState(true);

	const [isEditModalVisible, { setIsTrue: openEditModal, setIsFalse: closeEditModal }] = useBooleanState();
	const [isDeleteModalVisible, { setIsTrue: openDeleteModal, setIsFalse: closeDeleteModal }] = useBooleanState();
	const [
		isMarkDeliveredModalVisible,
		{ setIsTrue: openMarkDeliveredModal, setIsFalse: closeMarkDeliveredModal },
	] = useBooleanState();

	const handleDeletePress = (id: string) => {
		deletePackage(id);
		closeDeleteModal();
		addTrackingCode('');
		addCarrier({
			title: '',
			readable: CARRIER_PLACEHOLDER,
			siteUrl: '',
			logo: ''
		});
		addPackageTitle('');
		navigation.navigate(Screen.Home);

		showMessage({
			message: flashMassage.Deleted,
			type: 'default',
			backgroundColor: Colors.BACKGROUND_COLOR_WHITE_OPACITY80,
			color: Colors.BLACK,
		});
	}

	const handleMarkDelivered = (id: string) => {
		markDelivered(id);
		collapse();
		closeMarkDeliveredModal();
	}

	useEffect(() => {
		fetchCarriers();
	}, []);

	const currentCarrier = currentPackage
		? carriers?.filter(
			(carrier) => carrier.title.toLowerCase() === currentPackage.carrier?.toLowerCase(),
		)[0]
		: carriers[0];

	return currentPackage ? (
		<View style={{ flex: 1, position: 'relative' }}>
			<EditShipmentModal
				isVisible={isEditModalVisible}
				onClose={closeEditModal}
				onPressDelete={openDeleteModal}
				id={id}
				trackingCode={currentPackage?.trackingCode}
				userTitle={currentPackage.userTitle}
				carrier={currentCarrier?.readable}
			/>
			<Popup
				isVisible={isDeleteModalVisible}
				onClose={closeDeleteModal}
				title='Do you want delete the'
				subtitle='package'
				actionButtonText='Delete'
				handleActionButtonPress={() => handleDeletePress(id)}
			/>
			<Popup
				isVisible={isMarkDeliveredModalVisible}
				onClose={closeMarkDeliveredModal}
				title='Continue to mark this'
				subtitle='shipment as delivered'
				actionButtonText='Confirm'
				handleActionButtonPress={() => handleMarkDelivered(id)}
			/>
			<ImageBackground source={IMAGES.bgMain} style={globalStyle.appBg}>
				<View style={{ ...styles.content, height: isUpdatesNotifyVisible ? height - globalStyle.notifyButton.height : height }}>
					<Header
						title='Track Shipment'
						buttonIcons={[
							{
								icon: IMAGES.editIcon,
								onPress: openEditModal
							},
							{
								icon: IMAGES.directSend,
							},
						]}
					/>
					<View style={styles.container}>
						<View style={styles.main}>
							<Text style={styles.title}>
								{currentPackage.userTitle}
							</Text>
							<ShipmentCard
								trackingCode={currentPackage?.trackingCode}
								logo={currentCarrier?.logo}
								siteUrl={currentCarrier?.siteUrl}
								carrier={currentCarrier?.readable}
							/>
							{loading ? (
								<Waiting />
							) : (
								<View style={{ ...styles.card, flexGrow: isExpanded ? 1 : 0 }}>
									{updateCardVisible ? (
										<View>
											<View style={styles.cardTop}>
												<Text style={styles.cardTitle}>Last Update</Text>
											</View>
											<UpdateCard {...currentPackage.trackingDetails[currentPackage.trackingDetails.length - 1]} />
										</View>
									) : null}
									{currentPackage.trackingDetails.length > 1 ?
										<PackageHistory
											delivered={currentPackage.userDeliveryMark || currentPackage.status === TrackingStatus.Delivered}
											expanded={isExpanded}
											onPress={toggleExpanded}
											onPressDeliveryButton={openMarkDeliveredModal}
											history={currentPackage?.trackingDetails}
											updatesNotifyVisible={isUpdatesNotifyVisible}
										/> : null
									}
								</View>
							)}
						</View>
					</View>
				</View>
				{isUpdatesNotifyVisible ? (
					<NotifyButton onPressClose={closeUpdatesNotify} />
				) : null}
			</ImageBackground>
		</View>
	) : null;
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
	},
	content: {
		paddingBottom: Offsets.S,
	},
	main: {
		flex: 1,
		marginTop: Offsets.XS,
	},
	title: {
		fontWeight: 'bold',
		fontSize: 22,
		lineHeight: 28,
		letterSpacing: 0.35,
		color: Colors.BLACK,
		marginBottom: Offsets.XS,
	},
	card: {
		...globalStyle.card,
		paddingBottom: Offsets.M,
	},
	cardTop: {
		...globalStyle.flexRowCenter,
		paddingBottom: 9,
	},
	cardTitle: {
		flexGrow: 1,
		paddingRight: Offsets.S,
		fontSize: 12,
		lineHeight: 18,
		fontWeight: '500',
		letterSpacing: -0.08,
		textTransform: 'uppercase',
		color: Colors.GRAY,
	},
});
