import { applyMiddleware, createStore } from 'redux';
import { thunk } from 'redux-thunk';

import { logStoreEntities } from '../utils/debugEntities';
import { rootReducer } from './reducers/index';

export const store = createStore(
  rootReducer,
  undefined,
  applyMiddleware(thunk),
);

logStoreEntities(store);
