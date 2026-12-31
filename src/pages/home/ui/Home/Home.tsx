import { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useAuth } from '@features/auth';
import { usePackageFormActions } from '@features/package-form';
import { getCarrierByCode, useCarriers } from '@entities/carrier';
import {
  getPackagesByStatus,
  PackageCard,
  STATUS_FILTERS,
  TStatusFilter,
  usePackages,
} from '@entities/package';
import { HomeHeader } from '../HomeHeader';
import { HOME_TEXTS } from './constants';

import { ImageBackground, MainButton, Spinner } from '@shared/ui';
import { getTimeAgo } from '@shared/lib';
import { useBooleanState, useCurrentTime } from '@shared/hooks';
import { SCREENS, TScreenProps } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './Home.styles';

const TABS = Object.values(STATUS_FILTERS);

export const Home = ({ navigation }: TScreenProps<typeof SCREENS.home>) => {
  const { isAuthFinished } = useAuth();
  const [isLoadingPackages, { setIsFalse: finishLoadingPackages }] =
    useBooleanState(true);

  const { resetPackageForm } = usePackageFormActions();
  const currentTime = useCurrentTime();
  const { packages, isLoading, fetchPackages } = usePackages();
  const { carriers, fetchCarriers } = useCarriers();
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

  const handlePress = () => {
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
            <View style={styles.mainContainer}>
              <View style={styles.containerTab}>
                <View style={styles.listTab}>
                  {TABS.map((tab, index) => (
                    <TouchableOpacity
                      style={[
                        styles.buttonTab,
                        status === tab && styles.activeButtonTab,
                        index === 0 && styles.noSeparator,
                      ]}
                      onPress={() => setStatus(tab)}
                      key={tab}
                    >
                      <Text
                        style={[
                          styles.textTab,
                          status === tab && styles.activeTextTab,
                        ]}
                      >
                        {tab}
                      </Text>
                      <View style={styles.separatorButton} />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
              <FlatList
                data={filteredPackages}
                refreshControl={refreshControl}
                renderItem={({ item }) => (
                  <Pressable
                    onPress={() =>
                      navigation.navigate(SCREENS.trackShipment, {
                        id: item.id,
                      })
                    }
                  >
                    <PackageCard
                      {...item}
                      carrier={
                        getCarrierByCode(carriers, item.carrier)?.readable
                      }
                      timeAgo={getTimeAgo(item.updatedAt, currentTime)}
                    />
                  </Pressable>
                )}
              />
            </View>
          ) : (
            <ScrollView
              contentContainerStyle={styles.empty}
              refreshControl={refreshControl}
            >
              <Image style={styles.logo} source={IMAGES.logo} />
              <Text style={styles.mainText}>{HOME_TEXTS.emptyTitle}</Text>
              <Text style={styles.mainText}>{HOME_TEXTS.emptyDescription}</Text>
              <MainButton
                onPress={handlePress}
                title={HOME_TEXTS.addShipment}
              />
            </ScrollView>
          )}
        </View>
      </ImageBackground>
    </View>
  );
};
