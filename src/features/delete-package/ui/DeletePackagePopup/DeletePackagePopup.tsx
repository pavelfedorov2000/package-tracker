import { useDeletePackage } from '../../model';
import { DELETE_PACKAGE_POPUP_TEXTS } from './constants';
import { TDeletePackagePopupProps } from './DeletePackagePopup.props';

import { Popup } from '@shared/ui';

export const DeletePackagePopup = ({
  id,
  isVisible,
  onClose,
  onSuccess,
}: TDeletePackagePopupProps) => {
  const { removePackage } = useDeletePackage(onSuccess);

  const handleConfirm = () => {
    onClose();
    removePackage(id);
  };

  return (
    <Popup
      isVisible={isVisible}
      onClose={onClose}
      title={DELETE_PACKAGE_POPUP_TEXTS.title}
      subtitle={DELETE_PACKAGE_POPUP_TEXTS.subtitle}
      actionButtonText={DELETE_PACKAGE_POPUP_TEXTS.confirm}
      handleActionButtonPress={handleConfirm}
    />
  );
};
