import { Image, Text, View } from 'react-native';

import {
  STATUS_GROUP_ICONS,
  TRACKING_STATUS_GROUPS,
  TRACKING_STATUSES,
} from '../../constants/trackingStatuses';
import { Package as PackageType } from '../../interfaces/Package';

import { styles } from './Package.styles';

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
