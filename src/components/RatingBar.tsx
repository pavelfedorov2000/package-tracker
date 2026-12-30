import { useState } from 'react';
import {
	StyleSheet,
	View,
	Image,
	TouchableOpacity,
	Linking,
	Platform,
	Alert,
	Button,
} from 'react-native';
import Rate, { AndroidMarket } from 'react-native-rate';
import { IMAGES } from '../../assets/images';
import { Colors } from '../enum/theme/color';
import { FontSizeValue } from '../enum/theme/fontSize';
import { Offsets } from '../enum/theme/offset';
import { RateConfigProps } from '../interfaces/Rating';
import { AppStore } from './AppStores';

const MAX_RATING = [1, 2, 3, 4, 5];

export const RatingBar = () => {
	const [rating, setRating] = useState(0);

	return (
		<>
			<View style={styles.ratingBar}>
				{MAX_RATING.map((ratingValue) => (
					<TouchableOpacity
						activeOpacity={0.7}
						key={ratingValue}
						onPress={() => setRating(ratingValue)}
					>
						<Image
							style={styles.starImage}
							source={
								ratingValue <= rating
									? IMAGES.starFilledIcon
									: IMAGES.starCornerIcon
							}
						/>
					</TouchableOpacity>
				))}
			</View>
			<View>
				<Button
					title='Rate App'
					onPress={() => {
						const options = {
							AppleAppID: '1662821446',
							GooglePackageName: '',
							AmazonPackageName: '',
							OtherAndroidURL: '',
							preferredAndroidMarket: AndroidMarket.Google,
							preferInApp: false,
							openAppStoreIfInAppFails: true,
							inAppDelay: 3,
							fallbackPlatformURL: AppStore.AppleNativePrefix,
						};
						Rate.rate(options, (success) => {
							if (success) {
								openAppStore(Platform.OS, options);
							} else {
								openAppStore(AppStore.Android, options);
							}
						});

						const openAppStore = (platform: string, options: RateConfigProps) => {
							let url = '';
							if (platform === AppStore.iOS) {
								url = `${AppStore.AppleNativePrefix}id${options.AppleAppID}`;
							} else if (platform === AppStore.Android) {
								url = `${AppStore.GooglePrefix}${options.GooglePackageName}`;
							} else {
								url = options.fallbackPlatformURL;
							}

							if (url) {
								Linking.openURL(url).catch((error) => {
									Alert.alert(error, 'Please check for the App Store');
								});
							} else {
								console.warn('Invalid URL:', url);
							}
						};
					}}
				/>
			</View>
		</>
	);
};

const styles = StyleSheet.create({
	ratingBar: {
		flexDirection: 'row',
		justifyContent: 'center',
		marginTop: Offsets.S,
		marginBottom: 20,
	},
	starImage: {
		height: 40,
		width: 40,
		resizeMode: 'cover',
	},
	buttonBanner: {
		marginTop: 20,
		width: 300,
		height: 'auto',
		borderRadius: 20,
	},
	button: {
		paddingVertical: Offsets.S,
		alignItems: 'center',
	},
	buttonText: {
		fontWeight: '600',
		fontSize: FontSizeValue.XS,
		lineHeight: 20,
		letterSpacing: -0.5,
		color: Colors.BLACK,
	},
});
