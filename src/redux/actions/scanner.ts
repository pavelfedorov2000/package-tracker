import { QRCodePayload } from '../../interfaces/QRCodePayload';
import { ActionType } from '../actionsList';

export const setScanData = (data: QRCodePayload) => ({
    type: ActionType.SetScanData,
    payload: data,
});
