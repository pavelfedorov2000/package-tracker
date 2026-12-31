import { markDelivered } from '../actions';

import { useBooleanState, useBoundActions } from '@shared/hooks';

const ACTIONS = { markDelivered };

export const useMarkDelivered = (onSuccess: () => void) => {
  const actions = useBoundActions(ACTIONS);
  const [isMarking, { setIsTrue: startMarking, setIsFalse: finishMarking }] =
    useBooleanState();

  const confirmDelivery = async (id: string) => {
    if (isMarking) return;

    startMarking();
    const isMarked = await actions.markDelivered(id);
    finishMarking();

    if (isMarked) {
      onSuccess();
    }
  };

  return { isMarking, confirmDelivery };
};
