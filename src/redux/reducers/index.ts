import { combineReducers } from 'redux';

import { carriersReducer } from '@entities/carrier';
import { packagesReducer } from '@entities/package';
import packageReducer from './package';

export const rootReducer = combineReducers({
  packageReducer,
  packages: packagesReducer,
  carriers: carriersReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
