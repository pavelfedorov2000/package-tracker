import packageReducer from './package';
import packagesReducer from './packages';
import carriersReducer from './carriers';
import { combineReducers } from 'redux';

export const rootReducer = combineReducers({
    packageReducer,
    packagesReducer,
    carriersReducer
});

export type RootState = ReturnType<typeof rootReducer>;
