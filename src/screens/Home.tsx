import { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Pressable,
  Image,
  Platform,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ImageBackground } from '../ui/ImageBackground';
import { Header } from '../components/Header';
import { IMAGES } from '../../assets/images';
import { globalStyle } from '../styles/style';
import { MainButton } from '../ui/MainButton';
import {
  BORDER_RADIUSES,
  COLORS,
  FONT_SIZES,
  OFFSETS,
} from '../constants/theme';
import { SCREENS } from '../constants/screens';
import { RootStackParamList } from '../navigation/types';
import { useAuth } from '../hooks/useAuth';
import { useBooleanState } from '../hooks/useBooleanState';
import { useCurrentTime } from '../hooks/useCurrentTime';
import { useActions } from '../hooks/useActions';
import { CARRIER_PLACEHOLDER } from '../constants/carrierPlaceholder';
import { useTypedSelector } from '../hooks/useTypedSelector';
import {
  STATUS_FILTERS,
  TRACKING_STATUS_GROUPS,
  TStatusFilter,
} from '../constants/trackingStatuses';
import { Spinner } from '../ui/Spinner';
import { Package } from '../components/Package';
import { formatCarrier } from '../utils/formatCarrier';
import { getTimeAgo } from '../utils/getTimeAgo';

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

const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
  },
  empty: {
    alignItems: 'center',
    marginTop: 128,
  },
  logo: {
    width: 81.5,
    height: 81.08,
    marginBottom: 22,
  },
  mainText: {
    fontWeight: 'normal',
    fontSize: FONT_SIZES.s,
    lineHeight: 20,
    letterSpacing: -0.5,
    color: COLORS.gray,
  },
  containerTab: {
    width: '100%',
    justifyContent: 'center',
    marginTop: Platform.OS === 'ios' ? 10 : -18,
    marginBottom: OFFSETS.m,
  },
  listTab: {
    height: 30,
    ...globalStyle.flexRowCenter,
    borderWidth: 0.5,
    borderRadius: BORDER_RADIUSES.button,
    borderColor: COLORS.whiteOpacity50,
    backgroundColor: COLORS.whiteOpacity50,
  },
  textTab: {
    fontSize: FONT_SIZES.xs,
    lineHeight: 20,
    letterSpacing: -0.08,
    color: COLORS.black,
  },
  activeTextTab: {
    color: COLORS.white,
  },
  buttonTab: {
    minWidth: '33.3%',
    flexDirection: 'row',
    justifyContent: 'center',
    borderLeftWidth: 0.5,
    borderRadius: 0.5,
    borderLeftColor: COLORS.gray,
  },
  activeButtonTab: {
    paddingVertical: 2,
    borderRadius: BORDER_RADIUSES.button,
    backgroundColor: COLORS.black,
  },
  separatorButton: {
    backgroundColor: COLORS.gray,
  },
  noSeparator: {
    borderLeftWidth: 0,
    borderLeftColor: COLORS.whiteOpacity50,
  },
});
