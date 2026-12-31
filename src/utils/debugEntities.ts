// TODO: temporary logs of the main entities, remove at the end of the refactoring
import { RootState } from '../redux/reducers';

import { logEntity } from '@shared/lib';

type TLoggedStore = {
  getState: () => RootState;
  subscribe: (listener: () => void) => void;
};

/** Logs a part of the store each time it changes. */
export const logStoreEntities = (store: TLoggedStore) => {
  let previousState: Partial<RootState> = {};

  const logChanges = () => {
    const state = store.getState();
    const { packages } = state.packages;
    const { carriers } = state.carriers;

    if (packages !== previousState.packages?.packages) {
      logEntity('packages', packages);
    }
    if (carriers !== previousState.carriers?.carriers) {
      logEntity('carriers', carriers);
    }
    if (state.packageForm !== previousState.packageForm) {
      logEntity('package form', state.packageForm);
    }

    previousState = state;
  };

  logChanges();
  store.subscribe(logChanges);
};
