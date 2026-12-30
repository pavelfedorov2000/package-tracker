import { useState } from 'react';
import {
	StyleSheet,
	View,
	Image,
	TouchableOpacity,
	Button,
} from 'react-native';
import { IMAGES } from '../../assets/images';
import { Colors } from '../enum/theme/color';
import { FontSizeValue } from '../enum/theme/fontSize';
import { Offsets } from '../enum/theme/offset';
import { rateApp } from '../utils/rateApp';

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
				<Button title='Rate App' onPress={rateApp} />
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
