import { Image, Text, View } from 'react-native';

import { TRACKING_STATUS_GROUPS, TRACKING_STATUSES } from '../../model';
import { STATUS_GROUP_ICONS } from './constants';
import { TPackageCardProps } from './PackageCard.props';

import { styles } from './PackageCard.styles';

export const PackageCard = ({
  userTitle,
  trackingCode,
  carrier,
  status,
  timeAgo,
}: TPackageCardProps) => {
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
      {status === TRACKING_STATUSES.unknown && (
        <View style={styles.statusContainer}>
          <Text style={styles.status}>
            We are waiting for updates from the carrier
          </Text>
        </View>
      )}
    </View>
  );
};
