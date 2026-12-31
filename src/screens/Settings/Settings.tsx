import {
  Image,
  Linking,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { IMAGES } from '../../../assets/images';
import { RatingModal } from '../../components/RatingModal';
import { ERROR_MESSAGES } from '../../constants/errorMessages';
import { useBooleanState } from '../../hooks/useBooleanState';
import { Header } from '../../navigation/Header';
import { globalStyle } from '../../styles/style';
import { ImageBackground } from '../../ui/ImageBackground';
import { showErrorMessage } from '../../utils/showErrorMessage';

import { styles } from './Settings.styles';

const PRIVACY_POLICY =
  'https://docs.google.com/document/d/1IhK_UM2nnhl4yJbdOtbyecBJR_UXZLfYT_eXSGhjT2c/edit';

export const Settings = () => {
  const [isNotificationsEnabled, { toggleState: toggleNotifications }] =
    useBooleanState(true);
  const [
    isRatingModalVisible,
    { setIsTrue: openRatingModal, setIsFalse: closeRatingModal },
  ] = useBooleanState();

  const handlePressLink = async () => {
    const supported = await Linking.canOpenURL(PRIVACY_POLICY);

    if (supported) {
      await Linking.openURL(PRIVACY_POLICY);
    } else {
      showErrorMessage(ERROR_MESSAGES.openLink);
    }
  };

  return (
    <View style={styles.settings}>
      <RatingModal
        isVisible={isRatingModalVisible}
        onClose={closeRatingModal}
      />
      <ImageBackground source={IMAGES.bgSettings} style={globalStyle.appBg}>
        <Header title='Settings' />
        <View style={styles.settingsContainer}>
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
