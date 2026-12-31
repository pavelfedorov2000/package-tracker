import { DeliveryButton } from '../DeliveryButton';
import { MarkDeliveredPopup } from '../MarkDeliveredPopup';
import { TMarkDeliveredProps } from './MarkDelivered.props';

import { useBooleanState } from '@shared/hooks';

export const MarkDelivered = ({
  id,
  isDelivered,
  onSuccess,
}: TMarkDeliveredProps) => {
  const [isPopupVisible, { setIsTrue: openPopup, setIsFalse: closePopup }] =
    useBooleanState();

  return (
    <>
      <DeliveryButton isDelivered={isDelivered} onPress={openPopup} />
      <MarkDeliveredPopup
        id={id}
        isVisible={isPopupVisible}
        onClose={closePopup}
        onSuccess={onSuccess}
      />
    </>
  );
};
