import { deletePackage } from '../actions';

import { useBooleanState, useBoundActions } from '@shared/hooks';

const ACTIONS = { deletePackage };

export const useDeletePackage = (onSuccess: () => void) => {
  const actions = useBoundActions(ACTIONS);
  const [isDeleting, { setIsTrue: startDeleting, setIsFalse: finishDeleting }] =
    useBooleanState();

  const removePackage = async (id: string) => {
    if (isDeleting) return;

    startDeleting();
    const isDeleted = await actions.deletePackage(id);
    finishDeleting();

    if (isDeleted) {
      onSuccess();
    }
  };

  return { isDeleting, removePackage };
};
