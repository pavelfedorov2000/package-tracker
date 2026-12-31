import { useMarkDelivered } from '../../model';
import { TMarkDeliveredPopupProps } from './MarkDeliveredPopup.props';

import { Popup } from '@shared/ui';

export const MarkDeliveredPopup = ({
  id,
  isVisible,
  onClose,
  onSuccess,
}: TMarkDeliveredPopupProps) => {
  const { confirmDelivery } = useMarkDelivered(onSuccess);

  const handleConfirm = () => {
    onClose();
    confirmDelivery(id);
  };

  return (
    <Popup
      isVisible={isVisible}
      onClose={onClose}
      title='Continue to mark this'
      subtitle='shipment as delivered'
      actionButtonText='Confirm'
      handleActionButtonPress={handleConfirm}
    />
  );
};
