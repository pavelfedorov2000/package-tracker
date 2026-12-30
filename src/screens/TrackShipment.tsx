import { View, Text, StyleSheet } from 'react-native';
import { ImageBackground } from '../ui/ImageBackground';
import { useEffect } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { IMAGES } from '../../assets/images';
import { globalStyle } from '../styles/style';
import { Header } from '../navigation/Header';
import { COLORS, OFFSETS } from '../constants/theme';
import { UpdateCard } from '../components/UpdateCard';
import { ShipmentCard } from '../components/ShipmentCard';
import { NotifyButton } from '../components/NotifyButton';
import { Waiting } from '../components/Waiting';
import { EditShipmentModal } from '../components/EditShipmentModal';
import { PackageHistory } from '../components/PackageHistory';
import { RootStackParamList } from '../navigation/Navigator';
import { SCREENS } from '../constants/screens';
import { Package } from '../interfaces/Package';
import { Popup } from '../components/Popup';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { useBooleanState } from '../hooks/useBooleanState';
import { useActions } from '../hooks/useActions';
import { TRACKING_STATUSES } from '../constants/trackingStatuses';
import { Dimensions } from 'react-native';
import { CARRIER_PLACEHOLDER } from '../constants/carrierPlaceholder';
import { FLASH_MESSAGES } from '../constants/flashMessages';
import { showMessage } from 'react-native-flash-message';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof SCREENS.trackShipment
>;

const { height } = Dimensions.get('window');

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

  const currentPackage: Package = packages?.find((item) => item.id === id);

  const [isExpanded, { toggleState: toggleExpanded, setIsFalse: collapse }] =
    useBooleanState(
      !currentPackage.userDeliveryMark &&
        currentPackage.status !== TRACKING_STATUSES.delivered,
    );

  const updateCardVisible =
    currentPackage.trackingDetails.length > 1 &&
    !currentPackage.userDeliveryMark &&
    currentPackage.status !== TRACKING_STATUSES.delivered;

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

  const handleDeletePress = (id: string) => {
    deletePackage(id);
    closeDeleteModal();
    addTrackingCode('');
    addCarrier({
      title: '',
      readable: CARRIER_PLACEHOLDER,
      siteUrl: '',
      logo: '',
    });
    addPackageTitle('');
    navigation.popToTop();

    showMessage({
      message: FLASH_MESSAGES.deleted,
      type: 'default',
      backgroundColor: COLORS.whiteOpacity80,
      color: COLORS.black,
    });
  };

  const handleMarkDelivered = (id: string) => {
    markDelivered(id);
    collapse();
    closeMarkDeliveredModal();
  };

  useEffect(() => {
    fetchCarriers();
  }, []);

  const currentCarrier = currentPackage
    ? carriers?.filter(
        (carrier) =>
          carrier.title.toLowerCase() === currentPackage.carrier?.toLowerCase(),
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
        <View
          style={{
            ...styles.content,
            height: isUpdatesNotifyVisible
              ? height - globalStyle.notifyButton.height
              : height,
          }}
        >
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
              <Text style={styles.title}>{currentPackage.userTitle}</Text>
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
                      <UpdateCard
                        {...currentPackage.trackingDetails[
                          currentPackage.trackingDetails.length - 1
                        ]}
                      />
                    </View>
                  ) : null}
                  {currentPackage.trackingDetails.length > 1 ? (
                    <PackageHistory
                      delivered={
                        currentPackage.userDeliveryMark ||
                        currentPackage.status === TRACKING_STATUSES.delivered
                      }
                      expanded={isExpanded}
                      onPress={toggleExpanded}
                      onPressDeliveryButton={openMarkDeliveredModal}
                      history={currentPackage?.trackingDetails}
                      updatesNotifyVisible={isUpdatesNotifyVisible}
                    />
                  ) : null}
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
    paddingBottom: OFFSETS.s,
  },
  main: {
    flex: 1,
    marginTop: OFFSETS.xs,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: 0.35,
    color: COLORS.black,
    marginBottom: OFFSETS.xs,
  },
  card: {
    ...globalStyle.card,
    paddingBottom: OFFSETS.m,
  },
  cardTop: {
    ...globalStyle.flexRowCenter,
    paddingBottom: 9,
  },
  cardTitle: {
    flexGrow: 1,
    paddingRight: OFFSETS.s,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
    letterSpacing: -0.08,
    textTransform: 'uppercase',
    color: COLORS.gray,
  },
});
