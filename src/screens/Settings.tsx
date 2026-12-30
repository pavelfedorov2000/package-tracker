import { useCallback, useState } from 'react';
import {
  ImageBackground,
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  Linking,
  Pressable,
} from 'react-native';
import { ICON_SIZE, IMAGES } from '../../assets/images';
import { FontSizeValue } from '../enum/theme/fontSize';
import { globalStyle } from '../styles/style';
import { RatingModal } from '../components/RatingModal';
import { GradientButton } from '../ui/GradientButton';
import { Colors } from '../enum/theme/color';
import { Offsets } from '../enum/theme/offset';
import { Header } from '../navigation/Header';

const PRIVACY_POLICY =
  'https://docs.google.com/document/d/1IhK_UM2nnhl4yJbdOtbyecBJR_UXZLfYT_eXSGhjT2c/edit';

export const Settings = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [ratingModalVisible, setRatingModalVisible] = useState(false);
  const toggleRatingModal = () => setRatingModalVisible(!ratingModalVisible);

  const handlePressLink = useCallback(async () => {
    const supported = await Linking.canOpenURL(PRIVACY_POLICY);

    if (supported) {
      await Linking.openURL(PRIVACY_POLICY);
    } else {
      Alert.alert(`Don't know how to open this URL: ${PRIVACY_POLICY}`);
    }
  }, [PRIVACY_POLICY]);

  const toggleNotifications = () =>
    setNotificationsEnabled((prevState) => !prevState);

  return (
    <View style={styles.settings}>
      <RatingModal
        visible={ratingModalVisible}
        setVisible={setRatingModalVisible}
      />
      <ImageBackground source={IMAGES.bgSettings} style={globalStyle.appBg}>
        <Header title='Settings' />
        <View style={styles.settingsContainer}>
          {/* <GradientButton
            onPress={() => console.log('get premium')}
            title='Get All Premium Features'
            image={IMAGES.unlockIcon}
          /> */}
          <View style={styles.settingsInput}>
            <Image
              style={styles.settingsInputIcon}
              source={IMAGES.notificationIcon}
            />
            <Text style={styles.settingsText}>Notification</Text>
            <View style={styles.switchContainer}>
              <Text style={styles.switchTextOn}>ON</Text>
              <TouchableOpacity
                style={[
                  styles.switchTrack,
                  notificationsEnabled ? styles.trackOff : styles.trackOn,
                ]}
                activeOpacity={1}
                onPress={toggleNotifications}
              >
                <View
                  style={[
                    styles.switcThumb,
                    notificationsEnabled ? styles.thumbOff : styles.thumbOn,
                  ]}
                />
              </TouchableOpacity>
              <Text
                style={[
                  styles.switchTextOff,
                  notificationsEnabled
                    ? styles.switchTextOff
                    : styles.switchTextOffTransparent,
                ]}
              >
                OFF
              </Text>
            </View>
          </View>
          <Pressable style={styles.settingsInput}>
            <Image
              style={styles.settingsInputIcon}
              source={IMAGES.widgetsIcon}
            />
            <Text style={styles.settingsText}>Widgets</Text>
            <View style={styles.nextIconContainer}>
              <Image source={IMAGES.nextIcon} style={styles.nextIcon} />
            </View>
          </Pressable>
          <Pressable style={styles.settingsInput} onPress={toggleRatingModal}>
            <Image style={styles.settingsInputIcon} source={IMAGES.starIcon} />
            <Text style={styles.settingsText}>Rate us</Text>
            <View style={styles.nextIconContainer}>
              <Image source={IMAGES.nextIcon} style={styles.nextIcon} />
            </View>
          </Pressable>
          <Pressable onPress={handlePressLink} style={styles.settingsInput}>
            <Image
              style={styles.settingsInputIcon}
              source={IMAGES.privacyPolicyIcon}
            />
            <Text style={styles.settingsText}>Privacy Policy</Text>
            <View style={styles.nextIconContainer}>
              <Image source={IMAGES.nextIcon} style={styles.nextIcon} />
            </View>
          </Pressable>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  settings: {
    flex: 1,
  },
  settingsContainer: {
    flex: 1,
  },
  settingsHeader: {
    ...globalStyle.flexRowCenter,
    justifyContent: 'space-between',
    marginBottom: Offsets.L,
  },
  backIcon: {
    width: 18,
    height: ICON_SIZE,
  },
  settingsTitle: {
    fontWeight: '600',
    fontSize: FontSizeValue.M,
    lineHeight: 22,
    letterSpacing: -0.41,
    color: Colors.BLACK,
  },
  settingsInput: {
    height: 'auto',
    paddingVertical: Offsets.M,
    ...globalStyle.flexRowCenter,
    borderBottomWidth: 0.5,
    borderColor: Colors.BACKGROUND_COLOR_BLACK_OPACITY40,
    marginBottom: Offsets.M,
  },
  settingsInputIcon: {
    width: 20,
    height: 20,
    marginRight: Offsets.M,
  },
  settingsText: {
    fontWeight: '400',
    fontSize: FontSizeValue.M,
    lineHeight: 22,
    letterSpacing: -0.41,
    color: Colors.BLACK,
  },
  nextIconContainer: {
    marginLeft: 'auto',
  },
  nextIcon: {
    width: 8,
    height: 24,
  },
  switchTextOff: {
    fontWeight: '400',
    fontSize: FontSizeValue.XXS,
    color: Colors.BLACK,
    marginLeft: -30,
  },
  switchTextOffTransparent: {
    color: 'transparent',
  },
  switchTextOn: {
    fontWeight: '400',
    fontSize: FontSizeValue.XXS,
    color: Colors.BLACK,
    marginRight: -30,
  },
  switchContainer: {
    marginLeft: 'auto',
    marginRight: Offsets.S,
    ...globalStyle.flexRowCenter,
  },
  switchTrack: {
    width: 80,
    height: 30,
    borderRadius: 25,
    backgroundColor: Colors.BACKGROUND_COLOR_WHITE_OPACITY70,
    ...globalStyle.flexRowCenter,
  },
  trackOn: {
    justifyContent: 'flex-end',
  },
  trackOff: {
    justifyContent: 'flex-start',
  },
  switcThumb: {
    width: 38,
    height: 26,
    color: Colors.GRAY,
    borderRadius: 25,
    elevation: 8,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },
  thumbOn: {
    justifyContent: 'flex-start',
    backgroundColor: Colors.VIOLET,
  },
  thumbOff: {
    justifyContent: 'flex-end',
    backgroundColor: Colors.GRAY,
  },
});
