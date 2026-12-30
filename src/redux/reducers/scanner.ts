import { ActionType } from "../actionsList";
import { SetScanData, ScannerState } from "../types/scanner";

const initialState: ScannerState = {
	scanData: '',
};

const scannerReducer = (state = initialState, action: SetScanData): ScannerState => {
	switch (action.type) {
		case ActionType.SetScanData:
			return {
				...state,
				scanData: action.payload
			}
		default:
			return state
	}
}

export default scannerReducer;
