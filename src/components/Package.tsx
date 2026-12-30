import { useEffect, useState } from 'react';
import { View, StyleSheet, Image, Text } from 'react-native';
import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
  SHADOWS,
} from '../constants/theme';
import {
  STATUS_GROUP_ICONS,
  TRACKING_STATUS_GROUPS,
  TRACKING_STATUSES,
} from '../constants/trackingStatuses';
import { Package as PackageType } from '../interfaces/Package';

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
      const calculatedDate = Math.round(
        (updatedDate - currentDate) / (1000 * 60),
      );
      setMinutes(calculatedDate);
    }, 60_000);

    return () => clearInterval(interval);
  }, []);

  const formattedMinutes = `${minutes}`.padStart(2, '0');

  return (
    <View style={styles.package}>
      <View style={styles.packageContainerRow}>
        <Image
          style={styles.packageIcon}
          source={STATUS_GROUP_ICONS[TRACKING_STATUS_GROUPS[status]]}
        />
        <View style={styles.packageDetails}>
          <Text style={styles.packageTitle}>
            {userTitle} #{trackingCode}
          </Text>
          <Text style={styles.packageNumber}>{trackingCode}</Text>
          <Text style={styles.packageCarrier}>{carrier}</Text>
        </View>
        {status === TRACKING_STATUSES.unknown ? (
          <Text style={styles.time}>{formattedMinutes}min ago</Text>
        ) : null}
      </View>
      {status === TRACKING_STATUSES.unknown ? (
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
    padding: OFFSETS.m,
    minHeight: 88,
    backgroundColor: COLORS.whiteOpacity70,
    boxShadow: SHADOWS.default,
    borderRadius: BORDER_RADIUSES.card,
    marginBottom: OFFSETS.m,
  },
  packageContainerRow: {
    width: '100%',
    flexDirection: 'row',
    paddingRight: OFFSETS.s,
  },
  packageIcon: {
    width: 38,
    height: 38,
    borderRadius: BORDER_RADIUSES.card,
    marginRight: OFFSETS.s,
  },
  packageDetails: {
    flex: 1,
    flexDirection: 'column',
    paddingRight: 3,
  },
  packageTitle: {
    fontWeight: '600',
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    letterSpacing: -0.5,
    color: COLORS.black,
    marginBottom: OFFSETS.xxxs,
  },
  packageNumber: {
    fontWeight: '400',
    fontSize: FONT_SIZES.xs,
    lineheight: 20,
    letterSpacing: -0.08,
    color: COLORS.gray,
    marginBottom: OFFSETS.xxxs,
  },
  packageCarrier: {
    fontWeight: '400',
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: COLORS.gray,
  },
  statusContainer: {
    backgroundColor: COLORS.grayOpacity10,
    borderRadius: BORDER_RADIUSES.card,
    paddingVertical: 4,
    paddingHorizontal: OFFSETS.s,
    marginTop: OFFSETS.xxs,
  },
  status: {
    fontWeight: '400',
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: COLORS.gray,
  },
  time: {
    marginLeft: 'auto',
    fontWeight: '400',
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: COLORS.gray,
  },
});
