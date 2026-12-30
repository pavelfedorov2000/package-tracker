// TODO: temporary logs of the main entities, remove at the end of the refactoring
import { RootState } from '../redux/reducers';

type TLoggedStore = {
  getState: () => RootState;
  subscribe: (listener: () => void) => void;
};

export const logEntity = (name: string, value: unknown) => {
  if (__DEV__) {
    console.log(`[${name}]`, value);
  }
};

/** Logs a part of the store each time it changes. */
export const logStoreEntities = (store: TLoggedStore) => {
  let previousState: Partial<RootState> = {};

  const logChanges = () => {
    const state = store.getState();
    const { packages } = state.packagesReducer;
    const { carriers } = state.carriersReducer;

    if (packages !== previousState.packagesReducer?.packages) {
      logEntity('packages', packages);
    }
    if (carriers !== previousState.carriersReducer?.carriers) {
      logEntity('carriers', carriers);
    }
    if (state.packageReducer !== previousState.packageReducer) {
      logEntity('package form', state.packageReducer);
    }

    previousState = state;
  };

  logChanges();
  store.subscribe(logChanges);
};
