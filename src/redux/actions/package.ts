import { Carrier } from '../../interfaces/Carrier';
import { ActionType } from '../actionsList';

export const addTrackingCode = (data: string) => ({
    type: ActionType.AddTrackingCode,
    payload: data,
});

export const addCarrier = (data: Carrier | undefined) => ({
    type: ActionType.AddCarrier,
    payload: data,
});

export const addPackageTitle = (data: string) => ({
    type: ActionType.AddPackageTitle,
    payload: data,
});
