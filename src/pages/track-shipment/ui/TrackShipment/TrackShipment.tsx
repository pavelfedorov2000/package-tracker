import { useEffect } from 'react';
import { Text, View } from 'react-native';

import { DeletePackagePopup } from '@features/delete-package';
import { DeliveryButton, MarkDeliveredPopup } from '@features/mark-delivered';
import { usePackageFormActions } from '@features/package-form';
import { getCarrierByCode, useCarriers } from '@entities/carrier';
import {
  getIsDelivered,
  PackageHistory,
  ShipmentCard,
  UpdateCard,
  usePackages,
  Waiting,
} from '@entities/package';
import { EditShipmentModal } from '../EditShipmentModal';
import { NotifyButton } from '../NotifyButton';
import { TRACK_SHIPMENT_TEXTS } from './constants';

import { Header, ImageBackground } from '@shared/ui';
import { useBooleanState } from '@shared/hooks';
import { SCREENS, TScreenProps } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './TrackShipment.styles';

export const TrackShipment = ({
  route,
  navigation,
}: TScreenProps<typeof SCREENS.trackShipment>) => {
  const { packages, isLoading } = usePackages();

  const { carriers, fetchCarriers } = useCarriers();
  const { resetPackageForm } = usePackageFormActions();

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

  const handleDeleteSuccess = () => {
    // The user could leave the screen while the request was in progress
    if (navigation.isFocused()) {
      navigation.popToTop();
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

  const handlePressEdit = () => {
    resetPackageForm({ userTitle: userTitle ?? '' });
    navigation.navigate(SCREENS.editPackage, { id });
  };

  return (
    <View style={globalStyle.screen}>
      <EditShipmentModal
        isVisible={isEditModalVisible}
        onClose={closeEditModal}
        onPressEdit={handlePressEdit}
        onPressDelete={openDeleteModal}
      />
      <DeletePackagePopup
        id={id}
        isVisible={isDeleteModalVisible}
        onClose={closeDeleteModal}
        onSuccess={handleDeleteSuccess}
      />
      <MarkDeliveredPopup
        id={id}
        isVisible={isMarkDeliveredModalVisible}
        onClose={closeMarkDeliveredModal}
        onSuccess={collapse}
      />
      <ImageBackground source={IMAGES.bgMain} style={globalStyle.appBg}>
        <View style={styles.content}>
          <Header
            title={TRACK_SHIPMENT_TEXTS.title}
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
                        <Text style={styles.cardTitle}>
                          {TRACK_SHIPMENT_TEXTS.lastUpdate}
                        </Text>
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
                        isDelivered={isDelivered}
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
