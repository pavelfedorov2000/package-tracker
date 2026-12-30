import { QRCodePayload } from "../../interfaces/QRCodePayload";
import { ActionType } from "../actionsList";

export interface ScannerState {
    scanData?: {
        value?: string | number
    }
}

export interface SetScanData {
    type: typeof ActionType.SetScanData;
    payload?: QRCodePayload;
}