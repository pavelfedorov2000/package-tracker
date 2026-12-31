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

import { IMAGES } from '../../../assets/images';
import { Header } from '../../components/Header';
import { Package } from '../../components/Package';
import { CARRIER_PLACEHOLDER } from '../../constants/carrierPlaceholder';
import { SCREENS } from '../../constants/screens';
import {
  STATUS_FILTERS,
  TRACKING_STATUS_GROUPS,
  TStatusFilter,
} from '../../constants/trackingStatuses';
import { useActions } from '../../hooks/useActions';
import { useAuth } from '../../hooks/useAuth';
import { useBooleanState } from '../../hooks/useBooleanState';
import { useCurrentTime } from '../../hooks/useCurrentTime';
import { useTypedSelector } from '../../hooks/useTypedSelector';
import { RootStackParamList } from '../../navigation/types';
import { globalStyle } from '../../styles/style';
import { ImageBackground } from '../../ui/ImageBackground';
import { MainButton } from '../../ui/MainButton';
import { Spinner } from '../../ui/Spinner';
import { formatCarrier } from '../../utils/formatCarrier';
import { getTimeAgo } from '../../utils/getTimeAgo';

import { styles } from './Home.styles';

const TABS = Object.values(STATUS_FILTERS);

type Props = NativeStackScreenProps<RootStackParamList, typeof SCREENS.home>;

export const Home = ({ navigation }: Props) => {
  const { isAuthFinished } = useAuth();
  const [isLoadingPackages, { setIsFalse: finishLoadingPackages }] =
    useBooleanState(true);

  const { addTrackingCode, addCarrier, addPackageTitle } = useActions();
  const currentTime = useCurrentTime();
  const { packages } = useTypedSelector((state) => state.packagesReducer);
  const { carriers } = useTypedSelector((state) => state.carriersReducer);
  const [status, setStatus] = useState<TStatusFilter>(STATUS_FILTERS.all);
  const { fetchPackages, fetchCarriers } = useActions();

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
    return packages.filter(
      (item) =>
        TRACKING_STATUS_GROUPS[item.status] === status ||
        status === STATUS_FILTERS.all,
    );
  }, [packages, status]);

  const handlePress = () => {
    navigation.navigate(SCREENS.addPackage);
    addTrackingCode('');
    addCarrier({
      title: '',
      readable: CARRIER_PLACEHOLDER,
      logo: '',
      siteUrl: '',
    });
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
                    <Package
                      {...item}
                      carrier={formatCarrier(carriers, item)}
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
