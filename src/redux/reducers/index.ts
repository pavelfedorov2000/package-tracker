import { combineReducers } from 'redux';
import packageReducer from './package';
import packagesReducer from './packages';
import carriersReducer from './carriers';

export const rootReducer = combineReducers({
  packageReducer,
  packagesReducer,
  carriersReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
