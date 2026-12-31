import { useEffect, useMemo, useState } from 'react';
import { RefreshControl, View } from 'react-native';

import { useAuth } from '@features/auth';
import { usePackageFormActions } from '@features/package-form';
import { useCarriers } from '@entities/carrier';
import {
  getPackagesByStatus,
  STATUS_FILTERS,
  TStatusFilter,
  usePackages,
} from '@entities/package';
import { EmptyPackages } from '../EmptyPackages';
import { HomeHeader } from '../HomeHeader';
import { PackageList } from '../PackageList';
import { StatusTabs } from '../StatusTabs';

import { ImageBackground, Spinner } from '@shared/ui';
import { useBooleanState } from '@shared/hooks';
import { SCREENS, TScreenProps } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './Home.styles';

export const Home = ({ navigation }: TScreenProps<typeof SCREENS.home>) => {
  const { isAuthFinished } = useAuth();
  const [isLoadingPackages, { setIsFalse: finishLoadingPackages }] =
    useBooleanState(true);

  const { resetPackageForm } = usePackageFormActions();
  const { packages, isLoading, fetchPackages } = usePackages();
  const { fetchCarriers } = useCarriers();
  const [status, setStatus] = useState<TStatusFilter>(STATUS_FILTERS.all);

  useEffect(() => {
    if (!isAuthFinished) return;

    const loadPackages = async () => {
      await fetchPackages();
      finishLoadingPackages();
    };
    loadPackages();
    fetchCarriers();
  }, [isAuthFinished, fetchPackages, fetchCarriers, finishLoadingPackages]);

  const filteredPackages = useMemo(() => {
    return getPackagesByStatus(packages, status);
  }, [packages, status]);

  const handleRefresh = () => {
    fetchPackages();
    // Loads the carriers only if they were not loaded at the start
    fetchCarriers();
  };

  const handlePressPackage = (id: string) => {
    navigation.navigate(SCREENS.trackShipment, { id });
  };

  const handlePressAdd = () => {
    navigation.navigate(SCREENS.addPackage);
    resetPackageForm();
  };

  if (isLoadingPackages) {
    return <Spinner />;
  }

  const refreshControl = (
    <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
  );

  return (
    <View style={globalStyle.appContainer}>
      <ImageBackground source={IMAGES.bgMain} style={globalStyle.appBg}>
        <HomeHeader navigation={navigation} />
        <View style={styles.main}>
          {packages.length > 0 ? (
            <>
              <StatusTabs activeStatus={status} onChange={setStatus} />
              <PackageList
                packages={filteredPackages}
                refreshControl={refreshControl}
                onPressPackage={handlePressPackage}
              />
            </>
          ) : (
            <EmptyPackages
              refreshControl={refreshControl}
              onPressAdd={handlePressAdd}
            />
          )}
        </View>
      </ImageBackground>
    </View>
  );
};
