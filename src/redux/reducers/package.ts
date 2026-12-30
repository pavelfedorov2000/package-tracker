import { ActionType } from "../actionsList";
import { PackageAction, PackageState } from "../types/package";

const initialState: PackageState = {
	id: '',
	trackingCode: '',
	carrier: {
		title: '',
		readable: 'Courier company',
		logo: '',
		siteUrl: ''
	},
	userTitle: '',
};

const packageReducer = (state = initialState, action: PackageAction): PackageState => {
	switch (action.type) {
		case ActionType.AddTrackingCode:
			return {
				...state,
				trackingCode: action.payload
			}
		case ActionType.AddCarrier:
			return {
				...state,
				carrier: action.payload
			}
		case ActionType.AddPackageTitle:
			return {
				...state,
				userTitle: action.payload
			}
		default:
			return state
	}
}

export default packageReducer;
