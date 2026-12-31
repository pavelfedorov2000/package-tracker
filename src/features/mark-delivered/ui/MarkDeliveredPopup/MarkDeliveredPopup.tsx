import { useMarkDelivered } from '../../model';
import { MARK_DELIVERED_POPUP_TEXTS } from './constants';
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
      title={MARK_DELIVERED_POPUP_TEXTS.title}
      subtitle={MARK_DELIVERED_POPUP_TEXTS.subtitle}
      actionButtonText={MARK_DELIVERED_POPUP_TEXTS.confirm}
      handleActionButtonPress={handleConfirm}
    />
  );
};
