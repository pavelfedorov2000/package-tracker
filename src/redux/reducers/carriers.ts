import { ACTION_TYPES } from "../actionsList";
import { CarriersAction, CarriersState } from "../types/carriers";

const initialState: CarriersState = {
    carriers: [],
    loading: false,
    error: undefined,
};

const carriersReducer = (state = initialState, action: CarriersAction): CarriersState => {
    switch (action.type) {
        case ACTION_TYPES.fetchCarriers: {
            return {
                ...state,
                loading: true,
                error: undefined,
            };
        }
        case ACTION_TYPES.fetchCarriersSuccess: {
            return {
                loading: false,
                error: undefined,
                carriers: action.payload
            };
        }
        case ACTION_TYPES.fetchCarriersError: {
            return {
                loading: false,
                error: action.payload,
                carriers: []
            };
        }
        default: {
            return state;
        }
    }
};

export default carriersReducer;