import {
  resetPackageForm,
  setCarrier,
  setTrackingCode,
  setUserTitle,
} from '../actions';

import { useBoundActions } from '@shared/hooks';

const ACTIONS = { resetPackageForm, setCarrier, setTrackingCode, setUserTitle };

/** Does not subscribe to the form, so the component is not rendered on every input. */
export const usePackageFormActions = () => useBoundActions(ACTIONS);
