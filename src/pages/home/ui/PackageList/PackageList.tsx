import { FlatList, Pressable } from 'react-native';

import { getCarrierByCode, useCarriers } from '@entities/carrier';
import { PackageCard } from '@entities/package';
import { TPackageListProps } from './PackageList.props';

import { getTimeAgo } from '@shared/lib';
import { useCurrentTime } from '@shared/hooks';

export const PackageList = ({
  packages,
  refreshControl,
  onPressPackage,
}: TPackageListProps) => {
  const { carriers } = useCarriers();
  const currentTime = useCurrentTime();

  return (
    <FlatList
      data={packages}
      refreshControl={refreshControl}
      renderItem={({ item }) => (
        <Pressable onPress={() => onPressPackage(item.id)}>
          <PackageCard
            {...item}
            carrier={getCarrierByCode(carriers, item.carrier)?.readable}
            timeAgo={getTimeAgo(item.updatedAt, currentTime)}
          />
        </Pressable>
      )}
    />
  );
};
