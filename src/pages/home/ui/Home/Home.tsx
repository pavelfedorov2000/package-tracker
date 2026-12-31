import { RefreshControl, View } from 'react-native';

import { PackageList } from '@widgets/package-list';
import { useAuth } from '@features/auth';
import { StatusTabs, useStatusFilter } from '@features/filter-packages';
import { useLoadPackages } from '@features/load-packages';
import { usePackages } from '@entities/package';
import { EmptyPackages } from '../EmptyPackages';
import { HomeHeader } from '../HomeHeader';

import { ImageBackground, Spinner } from '@shared/ui';
import { SCREENS, TScreenProps } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './Home.styles';

export const Home = ({ navigation }: TScreenProps<typeof SCREENS.home>) => {
  const { isAuthFinished } = useAuth();
  const { packages } = usePackages();
  const { isFirstLoading, isRefreshing, refresh } =
    useLoadPackages(isAuthFinished);
  const { status, setStatus, filteredPackages } = useStatusFilter(packages);

  const handlePressPackage = (id: string) => {
    navigation.navigate(SCREENS.trackShipment, { id });
  };

  if (isFirstLoading) {
    return <Spinner />;
  }

  const refreshControl = (
    <RefreshControl refreshing={isRefreshing} onRefresh={refresh} />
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
            <EmptyPackages refreshControl={refreshControl} />
          )}
        </View>
      </ImageBackground>
    </View>
  );
};
