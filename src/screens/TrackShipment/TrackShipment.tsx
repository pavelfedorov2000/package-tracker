import { useEffect } from 'react';
import { Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  CARRIER_PLACEHOLDER,
  getCarrierByCode,
  useCarriers,
} from '@entities/carrier';
import {
  getIsDelivered,
  PackageHistory,
  ShipmentCard,
  UpdateCard,
  usePackages,
  Waiting,
} from '@entities/package';
import { DeliveryButton } from '../../components/DeliveryButton';
import { EditShipmentModal } from '../../components/EditShipmentModal';
import { NotifyButton } from '../../components/NotifyButton';
import { FLASH_MESSAGES } from '../../constants/flashMessages';
import { useActions } from '../../hooks/useActions';

import { Header, ImageBackground, Popup } from '@shared/ui';
import { showInfoMessage } from '@shared/lib';
import { useBooleanState } from '@shared/hooks';
import { SCREENS, TRootStackParamList } from '@shared/routes';
import { COLORS } from '@shared/constants';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './TrackShipment.styles';

type Props = NativeStackScreenProps<
  TRootStackParamList,
  typeof SCREENS.trackShipment
>;

export const TrackShipment = ({ route, navigation }: Props) => {
  const { packages, isLoading } = usePackages();

  const { carriers, fetchCarriers } = useCarriers();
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
    addCarrier(CARRIER_PLACEHOLDER);
    addPackageTitle('');

    // The user could leave the screen while the request was in progress
    if (navigation.isFocused()) {
      navigation.popToTop();
    }

    showInfoMessage(FLASH_MESSAGES.deleted, COLORS.whiteOpacity80);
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
  const isWaiting = isLoading || (!hasHistory && !isDelivered);
  const currentCarrier = getCarrierByCode(carriers, carrierCode);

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
                    history={trackingDetails}
                    isExpanded={isExpanded}
                    onToggle={toggleExpanded}
                    actionsSlot={
                      <DeliveryButton
                        delivered={isDelivered}
                        onPress={openMarkDeliveredModal}
                      />
                    }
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
