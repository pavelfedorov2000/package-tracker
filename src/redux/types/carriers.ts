import { Carrier } from "../../interfaces/Carrier";
import { ACTION_TYPES } from "../actionsList";

export interface CarriersState {
    carriers?: Carrier[];
    loading: boolean;
    error?: string;
}

interface FetchCarriersAction {
    type: typeof ACTION_TYPES.fetchCarriers;
}

interface FetchCarriersSuccessAction {
    type: typeof ACTION_TYPES.fetchCarriersSuccess;
    payload: any[]
}

interface FetchCarriersErrorAction {
    type: typeof ACTION_TYPES.fetchCarriersError;
    payload: string;
}

export type CarriersAction =
    | FetchCarriersAction
    | FetchCarriersSuccessAction
    | FetchCarriersErrorAction;