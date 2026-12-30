import { applyMiddleware, createStore } from 'redux';
import { thunk } from 'redux-thunk';
import { rootReducer } from './reducers/index';
import { logStoreEntities } from '../utils/debugEntities';

export const store = createStore(
  rootReducer,
  undefined,
  applyMiddleware(thunk),
);

logStoreEntities(store);
