import { useEffect } from 'react';
import { Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { showMessage } from 'react-native-flash-message';

import { IMAGES } from '../../../assets/images';
import { EditShipmentModal } from '../../components/EditShipmentModal';
import { NotifyButton } from '../../components/NotifyButton';
import { PackageHistory } from '../../components/PackageHistory';
import { Popup } from '../../components/Popup';
import { ShipmentCard } from '../../components/ShipmentCard';
import { UpdateCard } from '../../components/UpdateCard';
import { Waiting } from '../../components/Waiting';
import { CARRIER_PLACEHOLDER } from '../../constants/carrierPlaceholder';
import { FLASH_MESSAGES } from '../../constants/flashMessages';
import { SCREENS } from '../../constants/screens';
import { COLORS } from '../../constants/theme';
import { useActions } from '../../hooks/useActions';
import { useBooleanState } from '../../hooks/useBooleanState';
import { useTypedSelector } from '../../hooks/useTypedSelector';
import { Header } from '../../navigation/Header';
import { RootStackParamList } from '../../navigation/types';
import { globalStyle } from '../../styles/style';
import { ImageBackground } from '../../ui/ImageBackground';
import { getIsDelivered } from '../../utils/getIsDelivered';

import { styles } from './TrackShipment.styles';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof SCREENS.trackShipment
>;

export const TrackShipment = ({ route, navigation }: Props) => {
  const { packages, loading } = useTypedSelector(
    (state) => state.packagesReducer,
  );

  const { carriers } = useTypedSelector((state) => state.carriersReducer);
  const { fetchCarriers } = useActions();
  const {
    markDelivered,
    deletePackage,
    addTrackingCode,
    addCarrier,
    addPackageTitle,
  } = useActions();

  const { id } = route.params;

  const currentPackage = packages.find((item) => item.id === id);
  const isDelivered = getIsDelivered(currentPackage);

  const [isExpanded, { toggleState: toggleExpanded, setIsFalse: collapse }] =
    useBooleanState(!isDelivered);

  const [isUpdatesNotifyVisible, { setIsFalse: closeUpdatesNotify }] =
    useBooleanState(true);

  const [
    isEditModalVisible,
    { setIsTrue: openEditModal, setIsFalse: closeEditModal },
  ] = useBooleanState();
  const [
    isDeleteModalVisible,
    { setIsTrue: openDeleteModal, setIsFalse: closeDeleteModal },
  ] = useBooleanState();
  const [
    isMarkDeliveredModalVisible,
    { setIsTrue: openMarkDeliveredModal, setIsFalse: closeMarkDeliveredModal },
  ] = useBooleanState();

  const [isDeleting, { setIsTrue: startDeleting, setIsFalse: finishDeleting }] =
    useBooleanState();

  const handleDeletePress = async () => {
    closeDeleteModal();
    if (isDeleting) return;

    startDeleting();
    const isDeleted = await deletePackage(id);
    finishDeleting();

    if (!isDeleted) return;

    addTrackingCode('');
    addCarrier({
      title: '',
      readable: CARRIER_PLACEHOLDER,
      siteUrl: '',
      logo: '',
    });
    addPackageTitle('');

    // The user could leave the screen while the request was in progress
    if (navigation.isFocused()) {
      navigation.popToTop();
    }

    showMessage({
      message: FLASH_MESSAGES.deleted,
      type: 'default',
      backgroundColor: COLORS.whiteOpacity80,
      color: COLORS.black,
    });
  };

  const handleMarkDelivered = async () => {
    closeMarkDeliveredModal();

    if (await markDelivered(id)) {
      collapse();
    }
  };

  useEffect(() => {
    fetchCarriers();
  }, [fetchCarriers]);

  // The package is already deleted, but the screen is still closing
  if (!currentPackage) {
    return <ImageBackground source={IMAGES.bgMain} style={globalStyle.appBg} />;
  }

  const {
    trackingCode,
    userTitle,
    trackingDetails,
    carrier: carrierCode,
  } = currentPackage;
  const hasHistory = trackingDetails.length > 0;
  const isWaiting = loading || (!hasHistory && !isDelivered);
  const currentCarrier = carriers.find(
    ({ title }) => title.toLowerCase() === carrierCode?.toLowerCase(),
  );

  return (
    <View style={globalStyle.screen}>
      <EditShipmentModal
        isVisible={isEditModalVisible}
        onClose={closeEditModal}
        onPressDelete={openDeleteModal}
        id={id}
        trackingCode={trackingCode}
        userTitle={userTitle}
      />
      <Popup
        isVisible={isDeleteModalVisible}
        onClose={closeDeleteModal}
        title='Do you want delete the'
        subtitle='package'
        actionButtonText='Delete'
        handleActionButtonPress={handleDeletePress}
      />
      <Popup
        isVisible={isMarkDeliveredModalVisible}
        onClose={closeMarkDeliveredModal}
        title='Continue to mark this'
        subtitle='shipment as delivered'
        actionButtonText='Confirm'
        handleActionButtonPress={handleMarkDelivered}
      />
      <ImageBackground source={IMAGES.bgMain} style={globalStyle.appBg}>
        <View style={styles.content}>
          <Header
            title='Track Shipment'
            buttonIcons={[
              {
                icon: IMAGES.editIcon,
                onPress: openEditModal,
              },
              {
                icon: IMAGES.directSend,
              },
            ]}
          />
          <View style={styles.container}>
            <View style={styles.main}>
              <Text style={styles.title}>{userTitle}</Text>
              <ShipmentCard
                trackingCode={trackingCode}
                logo={currentCarrier?.logo}
                siteUrl={currentCarrier?.siteUrl}
                carrier={currentCarrier?.readable}
              />
              {isWaiting && <Waiting />}
              {!isWaiting && hasHistory && (
                <View style={[styles.card, isExpanded && styles.cardExpanded]}>
                  {!isDelivered && (
                    <View>
                      <View style={styles.cardTop}>
                        <Text style={styles.cardTitle}>Last Update</Text>
                      </View>
                      <UpdateCard
                        {...trackingDetails[trackingDetails.length - 1]}
                      />
                    </View>
                  )}
                  <PackageHistory
                    delivered={isDelivered}
                    expanded={isExpanded}
                    onPress={toggleExpanded}
                    onPressDeliveryButton={openMarkDeliveredModal}
                    history={trackingDetails}
                  />
                </View>
              )}
            </View>
          </View>
        </View>
        {isUpdatesNotifyVisible && (
          <NotifyButton onPressClose={closeUpdatesNotify} />
        )}
      </ImageBackground>
    </View>
  );
};
