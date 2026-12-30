import { Dispatch } from "redux";
import { apiClient } from "../../services/ApiService";
import { ActionType } from "../actionsList";
import { CarriersAction } from "../types/carriers";

export const fetchCarriers = () => {
    return async (dispatch: Dispatch<CarriersAction>) => {
        try {
            dispatch({ type: ActionType.FetchCarriers });
            const response = await apiClient.get('api/v1/carriers/');
            const data = response.data.map((item: any) => {
                return {
                    title: item.string,
                    readable: item.readable,
                    logo: item.logo,
                    siteUrl: item.siteUrl
                };
            });
            dispatch({
                type: ActionType.FetchCarriersSuccess,
                payload: data,
            });
        } catch {
            dispatch({
                type: ActionType.FetchCarriersError,
                payload: 'Something went wrong',
            });
        }
    };
};