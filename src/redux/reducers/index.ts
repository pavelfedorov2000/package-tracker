import scannerReducer from './scanner';
import packageReducer from './package';
import packagesReducer from './packages';
import carriersReducer from './carriers';
import { combineReducers } from 'redux';

export const rootReducer = combineReducers({
    scannerReducer,
    packageReducer,
    packagesReducer,
    carriersReducer
});

export type RootState = ReturnType<typeof rootReducer>;
