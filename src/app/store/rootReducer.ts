import { combineReducers } from 'redux';

import { packageFormReducer } from '@features/package-form';
import { carriersReducer } from '@entities/carrier';
import { packagesReducer } from '@entities/package';

export const rootReducer = combineReducers({
  packageForm: packageFormReducer,
  packages: packagesReducer,
  carriers: carriersReducer,
});

export type TRootState = ReturnType<typeof rootReducer>;
