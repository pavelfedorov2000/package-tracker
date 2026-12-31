import { useDeletePackage } from '../../model';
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
      title='Do you want delete the'
      subtitle='package'
      actionButtonText='Delete'
      handleActionButtonPress={handleConfirm}
    />
  );
};
