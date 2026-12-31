import { Image, Pressable, Text, TouchableOpacity, View } from 'react-native';

import { RatingModal } from '@features/rate-app';
import { PRIVACY_POLICY, SETTINGS_TEXTS } from './constants';

import { Header, ImageBackground } from '@shared/ui';
import { openLink } from '@shared/lib';
import { useBooleanState } from '@shared/hooks';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './Settings.styles';

export const Settings = () => {
  const [isNotificationsEnabled, { toggleState: toggleNotifications }] =
    useBooleanState(true);
  const [
    isRatingModalVisible,
    { setIsTrue: openRatingModal, setIsFalse: closeRatingModal },
  ] = useBooleanState();

  return (
    <View style={styles.settings}>
      <RatingModal
        isVisible={isRatingModalVisible}
        onClose={closeRatingModal}
      />
      <ImageBackground source={IMAGES.bgSettings} style={globalStyle.appBg}>
        <Header title={SETTINGS_TEXTS.title} />
        <View style={styles.settingsContainer}>
          <View style={styles.settingsInput}>
            <Image
              style={styles.settingsInputIcon}
              source={IMAGES.notificationIcon}
            />
            <Text style={styles.settingsText}>
              {SETTINGS_TEXTS.notification}
            </Text>
            <View style={styles.switchContainer}>
              <Text style={styles.switchTextOn}>{SETTINGS_TEXTS.on}</Text>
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
                {SETTINGS_TEXTS.off}
              </Text>
            </View>
          </View>
          <Pressable style={styles.settingsInput}>
            <Image
              style={styles.settingsInputIcon}
              source={IMAGES.widgetsIcon}
            />
            <Text style={styles.settingsText}>{SETTINGS_TEXTS.widgets}</Text>
            <View style={styles.nextIconContainer}>
              <Image source={IMAGES.nextIcon} style={styles.nextIcon} />
            </View>
          </Pressable>
          <Pressable style={styles.settingsInput} onPress={openRatingModal}>
            <Image style={styles.settingsInputIcon} source={IMAGES.starIcon} />
            <Text style={styles.settingsText}>{SETTINGS_TEXTS.rateUs}</Text>
            <View style={styles.nextIconContainer}>
              <Image source={IMAGES.nextIcon} style={styles.nextIcon} />
            </View>
          </Pressable>
          <Pressable
            onPress={() => openLink(PRIVACY_POLICY)}
            style={styles.settingsInput}
          >
            <Image
              style={styles.settingsInputIcon}
              source={IMAGES.privacyPolicyIcon}
            />
            <Text style={styles.settingsText}>
              {SETTINGS_TEXTS.privacyPolicy}
            </Text>
            <View style={styles.nextIconContainer}>
              <Image source={IMAGES.nextIcon} style={styles.nextIcon} />
            </View>
          </Pressable>
        </View>
      </ImageBackground>
    </View>
  );
};
