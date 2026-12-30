import { Carrier } from "../../interfaces/Carrier";
import { ActionType } from "../actionsList";

export interface CarriersState {
    carriers?: Carrier[];
    loading: boolean;
    error?: string;
}

interface FetchCarriersAction {
    type: ActionType.FetchCarriers;
}

interface FetchCarriersSuccessAction {
    type: ActionType.FetchCarriersSuccess;
    payload: any[]
}

interface FetchCarriersErrorAction {
    type: ActionType.FetchCarriersError;
    payload: string;
}

export type CarriersAction =
    | FetchCarriersAction
    | FetchCarriersSuccessAction
    | FetchCarriersErrorAction;