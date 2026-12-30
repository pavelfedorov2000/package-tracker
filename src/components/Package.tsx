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

type Props = PackageType & {
  timeAgo: string;
};

export const Package = ({
  userTitle,
  trackingCode,
  carrier,
  status,
  timeAgo,
}: Props) => {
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
        <Text style={styles.time}>{timeAgo}</Text>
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
    lineHeight: 20,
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
