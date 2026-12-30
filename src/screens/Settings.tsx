import { useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  Linking,
  Pressable,
} from 'react-native';
import { ImageBackground } from '../ui/ImageBackground';
import { ICON_SIZE, IMAGES } from '../../assets/images';
import { COLORS, FONT_SIZES, OFFSETS } from '../constants/theme';
import { globalStyle } from '../styles/style';
import { RatingModal } from '../components/RatingModal';
import { GradientButton } from '../ui/GradientButton';
import { useBooleanState } from '../hooks/useBooleanState';
import { Header } from '../navigation/Header';

const PRIVACY_POLICY =
  'https://docs.google.com/document/d/1IhK_UM2nnhl4yJbdOtbyecBJR_UXZLfYT_eXSGhjT2c/edit';

export const Settings = () => {
  const [isNotificationsEnabled, { toggleState: toggleNotifications }] =
    useBooleanState(true);
  const [
    isRatingModalVisible,
    { setIsTrue: openRatingModal, setIsFalse: closeRatingModal },
  ] = useBooleanState();

  const handlePressLink = useCallback(async () => {
    const supported = await Linking.canOpenURL(PRIVACY_POLICY);

    if (supported) {
      await Linking.openURL(PRIVACY_POLICY);
    } else {
      Alert.alert(`Don't know how to open this URL: ${PRIVACY_POLICY}`);
    }
  }, [PRIVACY_POLICY]);

  return (
    <View style={styles.settings}>
      <RatingModal
        isVisible={isRatingModalVisible}
        onClose={closeRatingModal}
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
                  isNotificationsEnabled ? styles.trackOff : styles.trackOn,
                ]}
                activeOpacity={1}
                onPress={toggleNotifications}
              >
                <View
                  style={[
                    styles.switcThumb,
                    isNotificationsEnabled ? styles.thumbOff : styles.thumbOn,
                  ]}
                />
              </TouchableOpacity>
              <Text
                style={[
                  styles.switchTextOff,
                  isNotificationsEnabled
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
          <Pressable style={styles.settingsInput} onPress={openRatingModal}>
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
    marginBottom: OFFSETS.l,
  },
  backIcon: {
    width: 18,
    height: ICON_SIZE,
  },
  settingsTitle: {
    fontWeight: '600',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.41,
    color: COLORS.black,
  },
  settingsInput: {
    height: 'auto',
    paddingVertical: OFFSETS.m,
    ...globalStyle.flexRowCenter,
    borderBottomWidth: 0.5,
    borderColor: COLORS.blackOpacity40,
    marginBottom: OFFSETS.m,
  },
  settingsInputIcon: {
    width: 20,
    height: 20,
    marginRight: OFFSETS.m,
  },
  settingsText: {
    fontWeight: '400',
    fontSize: FONT_SIZES.m,
    lineHeight: 22,
    letterSpacing: -0.41,
    color: COLORS.black,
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
    fontSize: FONT_SIZES.xxs,
    color: COLORS.black,
    marginLeft: -30,
  },
  switchTextOffTransparent: {
    color: 'transparent',
  },
  switchTextOn: {
    fontWeight: '400',
    fontSize: FONT_SIZES.xxs,
    color: COLORS.black,
    marginRight: -30,
  },
  switchContainer: {
    marginLeft: 'auto',
    marginRight: OFFSETS.s,
    ...globalStyle.flexRowCenter,
  },
  switchTrack: {
    width: 80,
    height: 30,
    borderRadius: 25,
    backgroundColor: COLORS.whiteOpacity70,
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
    color: COLORS.gray,
    borderRadius: 25,
    elevation: 8,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },
  thumbOn: {
    justifyContent: 'flex-start',
    backgroundColor: COLORS.violet,
  },
  thumbOff: {
    justifyContent: 'flex-end',
    backgroundColor: COLORS.gray,
  },
});
