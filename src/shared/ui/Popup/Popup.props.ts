export type TPopupProps = {
  title: string;
  subtitle: string;
  actionButtonText: string;
  isVisible: boolean;
  onClose: () => void;
  handleActionButtonPress: () => void;
};
