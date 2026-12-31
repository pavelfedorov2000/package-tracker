import { combineReducers } from 'redux';

import carriersReducer from './carriers';
import packageReducer from './package';
import packagesReducer from './packages';

export const rootReducer = combineReducers({
  packageReducer,
  packagesReducer,
  carriersReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
