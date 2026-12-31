import { applyMiddleware, createStore } from 'redux';
import { thunk } from 'redux-thunk';

import { logStoreEntities } from './logStoreEntities';
import { rootReducer } from './rootReducer';

export const store = createStore(
  rootReducer,
  undefined,
  applyMiddleware(thunk),
);

logStoreEntities(store);
