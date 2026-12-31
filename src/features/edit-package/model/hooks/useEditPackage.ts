import { editPackage } from '../actions';

import { useBooleanState, useBoundActions } from '@shared/hooks';

const ACTIONS = { editPackage };

export const useEditPackage = (onSuccess: () => void) => {
  const actions = useBoundActions(ACTIONS);
  const [isSaving, { setIsTrue: startSaving, setIsFalse: finishSaving }] =
    useBooleanState();

  const savePackage = async (id: string, userTitle: string) => {
    if (isSaving) return;

    startSaving();
    const isSaved = await actions.editPackage(id, userTitle);
    finishSaving();

    if (isSaved) {
      onSuccess();
    }
  };

  return { isSaving, savePackage };
};
