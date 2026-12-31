import { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  CARRIER_PLACEHOLDER,
  getCarrierByCode,
  useCarriers,
} from '@entities/carrier';
import {
  getPackagesByStatus,
  PackageCard,
  STATUS_FILTERS,
  TStatusFilter,
  usePackages,
} from '@entities/package';
import { Header } from '../../components/Header';
import { useActions } from '../../hooks/useActions';
import { useAuth } from '../../hooks/useAuth';

import { ImageBackground, MainButton, Spinner } from '@shared/ui';
import { getTimeAgo } from '@shared/lib';
import { useBooleanState, useCurrentTime } from '@shared/hooks';
import { SCREENS, TRootStackParamList } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './Home.styles';

const TABS = Object.values(STATUS_FILTERS);

type Props = NativeStackScreenProps<TRootStackParamList, typeof SCREENS.home>;

export const Home = ({ navigation }: Props) => {
  const { isAuthFinished } = useAuth();
  const [isLoadingPackages, { setIsFalse: finishLoadingPackages }] =
    useBooleanState(true);

  const { addTrackingCode, addCarrier, addPackageTitle } = useActions();
  const currentTime = useCurrentTime();
  const { packages, fetchPackages } = usePackages();
  const { carriers, fetchCarriers } = useCarriers();
  const [status, setStatus] = useState<TStatusFilter>(STATUS_FILTERS.all);

  useEffect(() => {
    if (!isAuthFinished) return;

    const loadPackages = async () => {
      try {
        await fetchPackages();
      } catch (error) {
        console.error('Unable to load packages:', error);
      } finally {
        finishLoadingPackages();
      }
    };
    loadPackages();
    fetchCarriers();
  }, [isAuthFinished, fetchPackages, fetchCarriers, finishLoadingPackages]);

  const filteredPackages = useMemo(() => {
    return getPackagesByStatus(packages, status);
  }, [packages, status]);

  const handlePress = () => {
    navigation.navigate(SCREENS.addPackage);
    addTrackingCode('');
    addCarrier(CARRIER_PLACEHOLDER);
    addPackageTitle('');
  };

  if (isLoadingPackages) {
    return <Spinner />;
  }

  return (
    <View style={globalStyle.appContainer}>
      <ImageBackground source={IMAGES.bgMain} style={globalStyle.appBg}>
        <Header navigation={navigation} />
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
            <View style={styles.empty}>
              <Image style={styles.logo} source={IMAGES.logo} />
              <Text style={styles.mainText}>There are no active parcels</Text>
              <Text style={styles.mainText}>
                Use the tracking number to start tracking
              </Text>
              <MainButton onPress={handlePress} title='Add shipment' />
            </View>
          )}
        </View>
      </ImageBackground>
    </View>
  );
};
