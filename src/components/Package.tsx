import { useEffect, useState } from 'react';
import { View, StyleSheet, Image, Text } from 'react-native';
import { IMAGES } from '../../assets/images';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Colors } from '../enum/theme/color';
import { FontSizeValue } from '../enum/theme/fontSize';
import { Offsets } from '../enum/theme/offset';
import { Shadows } from '../enum/theme/shadow';
import { Package as PackageType } from '../interfaces/Package';

enum StatusGroup {
  Shipping = 'Shipping',
  Delivered = 'Delivered',
  Waiting = 'Waiting',
  Error = 'Error',
}

enum TrackingStatus {
  Unknown = 'unknown',
  PreTransit = 'pre_transit',
  InTransit = 'in_transit',
  OutForDelivery = 'out_for_delivery',
  Delivered = 'delivered',
  AvailableForPickup = 'available_for_pickup',
  ReturnedToSender = 'returned_to_sender',
  Failure = 'failure',
  Cancelled = 'cancelled',
  Error = 'error',
}

export const STATUSES_MAP = {
  [TrackingStatus.Unknown]: StatusGroup.Waiting,
  [TrackingStatus.PreTransit]: StatusGroup.Shipping,
  [TrackingStatus.InTransit]: StatusGroup.Shipping,
  [TrackingStatus.OutForDelivery]: StatusGroup.Shipping,
  [TrackingStatus.Delivered]: StatusGroup.Delivered,
  [TrackingStatus.AvailableForPickup]: StatusGroup.Delivered,
  [TrackingStatus.ReturnedToSender]: StatusGroup.Error,
  [TrackingStatus.Failure]: StatusGroup.Error,
  [TrackingStatus.Cancelled]: StatusGroup.Error,
  [TrackingStatus.Error]: StatusGroup.Error,
};

const STATUS_IMAGES = {
  [TrackingStatus.Unknown]: IMAGES.waitingIcon,
  [TrackingStatus.PreTransit]: IMAGES.shippingIcon,
  [TrackingStatus.InTransit]: IMAGES.shippingIcon,
  [TrackingStatus.OutForDelivery]: IMAGES.shippingIcon,
  [TrackingStatus.Delivered]: IMAGES.deliveredIcon,
  [TrackingStatus.AvailableForPickup]: IMAGES.deliveredIcon,
  [TrackingStatus.ReturnedToSender]: IMAGES.errorIcon,
  [TrackingStatus.Failure]: IMAGES.errorIcon,
  [TrackingStatus.Cancelled]: IMAGES.errorIcon,
  [TrackingStatus.Error]: IMAGES.errorIcon,
};

export const Package = ({
  userTitle,
  trackingCode,
  carrier,
  status,
}: PackageType) => {
  const currentDate = new Date();
  const [minutes, setMinutes] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const updatedDate = new Date();      
      const calculatedDate = Math.round((updatedDate - currentDate) / (1000 * 60));
      setMinutes(calculatedDate);
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const formattedMinutes = `${minutes}`.padStart(2, '0');

  return (
    <View style={styles.package}>
      <View style={styles.packageContainerRow}>
        <Image style={styles.packageIcon} source={STATUS_IMAGES[status]} />
        <View style={styles.packageDetails}>
          <Text style={styles.packageTitle}>
            {userTitle} #{trackingCode}
          </Text>
          <Text style={styles.packageNumber}>{trackingCode}</Text>
          <Text style={styles.packageCarrier}>{carrier}</Text>
        </View>
        {status === TrackingStatus.Unknown ? (
          <Text style={styles.time}>{formattedMinutes}min ago</Text>
        ) : null}
      </View>
      {status === TrackingStatus.Unknown ? (
        <View style={styles.statusContainer}>
          <Text style={styles.status}>
            We are waiting for updates from the carrier
          </Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  package: {
    alignItems: 'flex-start',
    padding: Offsets.M,
    minHeight: 88,
    backgroundColor: Colors.BACKGROUND_COLOR_WHITE_OPACITY70,
    boxShadow: Shadows.default,
    borderRadius: BorderRadiuses.Card,
    marginBottom: Offsets.M,
  },
  packageContainerRow: {
    width: '100%',
    flexDirection: 'row',
    paddingRight: Offsets.S,
  },
  packageIcon: {
    width: 38,
    height: 38,
    borderRadius: BorderRadiuses.Card,
    marginRight: Offsets.S,
  },
  packageDetails: {
    flex: 1,
    flexDirection: 'column',
    paddingRight: 3,
  },
  packageTitle: {
    fontWeight: '600',
    fontSize: FontSizeValue.S,
    lineHeight: 20,
    letterSpacing: -0.5,
    color: Colors.BLACK,
    marginBottom: Offsets.XXXS,
  },
  packageNumber: {
    fontWeight: '400',
    fontSize: FontSizeValue.XS,
    lineheight: 20,
    letterSpacing: -0.08,
    color: Colors.GRAY,
    marginBottom: Offsets.XXXS,
  },
  packageCarrier: {
    fontWeight: '400',
    fontSize: FontSizeValue.XS,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: Colors.GRAY,
  },
  statusContainer: {
    backgroundColor: Colors.BACKGROUND_COLOR_GRAY_OPACITY10,
    borderRadius: BorderRadiuses.Card,
    paddingVertical: 4,
    paddingHorizontal: Offsets.S,
    marginTop: Offsets.XXS,
  },
  status: {
    fontWeight: '400',
    fontSize: FontSizeValue.XS,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: Colors.GRAY,
  },
  time: {
    marginLeft: 'auto',
    fontWeight: '400',
    fontSize: FontSizeValue.XS,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: Colors.GRAY,
  },
});
