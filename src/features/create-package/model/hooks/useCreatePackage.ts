import { TCreatePackageData, usePackages } from '@entities/package';
import { createPackage } from '../actions';
import { CREATE_PACKAGE_MESSAGES } from '../constants';

import { showErrorMessage } from '@shared/lib';
import { useBooleanState, useBoundActions } from '@shared/hooks';

const ACTIONS = { createPackage };

export const useCreatePackage = (onSuccess: () => void) => {
  const { packages } = usePackages();
  const actions = useBoundActions(ACTIONS);
  const [
    isSubmitting,
    { setIsTrue: startSubmitting, setIsFalse: finishSubmitting },
  ] = useBooleanState();

  const submitPackage = async (data: TCreatePackageData) => {
    const isDuplicate = packages.some(
      ({ trackingCode }) => trackingCode === data.trackingCode,
    );

    if (isDuplicate) {
      showErrorMessage(CREATE_PACKAGE_MESSAGES.duplicate);
      return;
    }

    startSubmitting();
    const isCreated = await actions.createPackage(data);
    finishSubmitting();

    if (isCreated) {
      onSuccess();
    }
  };

  return { isSubmitting, submitPackage };
};
