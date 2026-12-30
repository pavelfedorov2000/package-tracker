import { StyleSheet } from 'react-native';
import {
	ARROW_ICON_WIDTH,
	CLOSE_ICON_SIZE,
	ICON_SIZE,
	ICON_SIZE_XXS,
} from '../../assets/images';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Colors } from '../enum/theme/color';
import { FontSizeValue } from '../enum/theme/fontSize';
import { Offsets } from '../enum/theme/offset';

export const globalStyle = StyleSheet.create({
	appContainer: {
		flex: 1,
		justifyContent: 'center',
	},
	appBg: {
		flex: 1,
		paddingHorizontal: Offsets.L,
	},
	icon: {
		width: ICON_SIZE,
		height: ICON_SIZE
	},
	smallIcon: {
		width: ICON_SIZE_XXS,
		height: ICON_SIZE_XXS
	},
	arrowIcon: {
		width: ARROW_ICON_WIDTH,
		height: ICON_SIZE
	},
	closeIcon: {
		position: 'absolute',
		top: 46,
		right: Offsets.L,
		width: CLOSE_ICON_SIZE,
		height: CLOSE_ICON_SIZE
	},
	searchInput: {
		outlineStyle: 'none',
		borderRadius: BorderRadiuses.Button,
		borderWidth: 1,
		borderStyle: 'solid',
		borderColor: Colors.WHITE,
	},
	flexRowCenter: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	flexColumnStart: {
		flexDirection: 'column',
		alignItems: 'flex-start',
	},
	absoluteFull: {
		position: 'absolute',
		top: 0,
		bottom: 0,
	},
	carrierLogo: {
		width: ICON_SIZE,
		height: ICON_SIZE,
		marginRight: Offsets.S
	},
	card: {
		backgroundColor: Colors.WHITE,
		borderRadius: BorderRadiuses.Card,
		paddingVertical: Offsets.XS,
		paddingHorizontal: Offsets.M
	},
	cardTitle: {
		fontWeight: '500',
		fontSize: FontSizeValue.S,
		lineHeight: 20,
		letterSpacing: -0.5,
		color: Colors.BLACK,
		marginBottom: Offsets.XXXS
	},
	cardPlace: {
		fontSize: FontSizeValue.XS,
		lineHeight: 20,
		letterSpacing: -0.08,
		color: Colors.BLACK,
		marginBottom: Offsets.XXXS
	},
	date: {
		fontSize: FontSizeValue.XS,
		lineHeight: 20,
		letterSpacing: -0.08,
		color: Colors.GRAY,
		marginRight: Offsets.XS
	},
	time: {
		fontSize: FontSizeValue.XS,
		lineHeight: 20,
		letterSpacing: -0.08,
		color: Colors.GRAY
	},
	buttonGradient: {
		position: 'absolute',
		top: 0,
		left: 0,
		width: '100%',
		height: '100%',
		borderRadius: BorderRadiuses.Card,
	},
	buttonWrapper: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center'
	},
	buttonText: {
		fontSize: FontSizeValue.M,
		lineHeight: 22,
		letterSpacing: -0.408,
	},
	modalButton: {
		height: 60,
		paddingHorizontal: Offsets.L
	},
	flash: {
		alignSelf: 'center',
		justifyContent: 'center',
		paddingVertical: Offsets.XXS,
		paddingHorizontal: Offsets.XL,
		borderRadius: BorderRadiuses.Tooltip,
	},
	notifyButton: {
		height: 86
	},
	updateCard: {
		height: 134
	}
});
