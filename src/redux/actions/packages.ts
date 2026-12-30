import { Dispatch } from 'redux';
import jwt_decode from 'jwt-decode';
import { ActionType } from '../actionsList';
import { Package } from '../../interfaces/Package';
import { Carrier } from '../../interfaces/Carrier';
import { apiClient, getTokenFromStorage } from '../../services/ApiService';
import { PackagesAction } from '../types/packages';
import { showMessage } from 'react-native-flash-message';
import { flashMassage } from '../../enum/flashMessage';
import { Colors } from '../../enum/theme/color';
import { Alert } from 'react-native';

export const fetchPackages = () => {
	return async (dispatch: Dispatch<PackagesAction>) => {
		dispatch({ type: ActionType.FetchPackages });
		const token = await getTokenFromStorage();
		const decoded = jwt_decode<{ user_id: string }>(token!);
		const response = await apiClient.get(
			`api/v1/users/${decoded.user_id}/trackers/`,
		);
		dispatch({
			type: ActionType.FetchPackagesSuccess,
			payload: response.data,
		});
	};
};

export const addPackage = (data: Package) => ({
	type: ActionType.AddPackage,
	payload: data,
});

export const createPackage = (userTitle?: string, trackingCode?: string, carrier?: Carrier) => {
	return async (dispatch: Dispatch<PackagesAction>) => {
		try {
			const response = await apiClient.post(`api/v1/tracker-create/`, {
				trackingCode: trackingCode,
				carrier: carrier?.readable,
				userTitle: userTitle ?? `Tracking #${trackingCode}`,
				testMode: false
			});
			if (response.status === 400) {
				showMessage({
					message: response.data.detail,
					type: 'default',
					backgroundColor: Colors.BACKGROUND_COLOR_WHITE_OPACITY70,
					color: Colors.BLACK,
				});
				return
			};

			dispatch({
				type: ActionType.AddPackage,
				payload: response.data
			});

			showMessage({
				message: flashMassage.Added,
				type: 'default',
				backgroundColor: Colors.BACKGROUND_COLOR_WHITE_OPACITY70,
				color: Colors.BLACK,
			});
		} catch (error) {
			Alert.alert('Error', error.response && error.response.data && error.response.data.detail === "Failed to get tracker data about package: The carrier you have provided is not supported by EasyPost. Please confirm the carrier is entered correctly and is currently supported." ? 'The carrier you have provided is not currently supported. Please check your carrier name and try again.' : "Sorry, the carrier is currently unavailable.");
		}
	};
};

export const editPackage = (data: Package) => ({
	type: ActionType.EditPackage,
	payload: data,
});

export const updatePackage = (
	id: string,
	userTitle?: string,
	trackingCode?: string,
) => {
	return async (dispatch: Dispatch<PackagesAction>) => {
		try {
			const token = await getTokenFromStorage();
			const decoded = jwt_decode<{ user_id: string }>(token!);
			const response = await apiClient.patch(
				`api/v1/users/${decoded.user_id}/trackers/${id}/`,
				{
					userTitle: userTitle ?? `Tracking #${trackingCode}`,
				},
			);
			dispatch({
				type: ActionType.EditPackage,
				payload: response.data,
			});
		} catch (error) {
			console.log(error);
		}
	};
};

export const markDelivered = (id: string) => {
	return async (dispatch: Dispatch<PackagesAction>) => {
		try {
			dispatch({
				type: ActionType.MarkDelivered,
				payload: id,
			});
			const token = await getTokenFromStorage();
			const decoded = jwt_decode<{ user_id: string }>(token!);
			await apiClient.patch(`api/v1/users/${decoded.user_id}/trackers/${id}/`, {
				userDeliveryMark: true,
			});
			dispatch({
				type: ActionType.MarkDeliveredSuccess,
				payload: id,
			});
		} catch {
			dispatch({
				type: ActionType.MarkDeliveredError,
				payload: 'Something went wrong',
			});
		}
	};
};

export const deletePackage = (id: string) => {
	return async (dispatch: Dispatch<PackagesAction>) => {
		const token = await getTokenFromStorage();
		const decoded = jwt_decode<{ user_id: string }>(token!);
		await apiClient.delete(`api/v1/users/${decoded.user_id}/trackers/${id}/`);
		dispatch({
			type: ActionType.DeletePackage,
			payload: id,
		});
	};
};
