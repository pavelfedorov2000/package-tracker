import { StyleSheet } from 'react-native';

import { BORDER_RADIUSES, COLORS, OFFSETS } from '../../constants/theme';
import { globalStyle } from '../../styles/style';

export const styles = StyleSheet.create({
  modal: {
    ...globalStyle.absoluteFull,
    right: 0,
    left: 0,
    zIndex: 100,
  },
  overlay: {
    ...globalStyle.buttonGradient,
  },
  buttonsGroup: {
    marginTop: 'auto',
    paddingHorizontal: OFFSETS.l,
    paddingBottom: OFFSETS.xxl,
  },
  buttonsWrapper: {
    marginBottom: OFFSETS.xs,
  },
  editButton: {
    ...globalStyle.buttonWrapper,
    ...globalStyle.modalButton,
    borderTopLeftRadius: BORDER_RADIUSES.alert,
    borderTopRightRadius: BORDER_RADIUSES.alert,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.gray,
  },
  deleteButton: {
    ...globalStyle.buttonWrapper,
    ...globalStyle.modalButton,
    borderBottomLeftRadius: BORDER_RADIUSES.alert,
    borderBottomRightRadius: BORDER_RADIUSES.alert,
  },
  deleteButtonText: {
    ...globalStyle.buttonText,
    color: COLORS.red,
  },
  cancelButton: {
    ...globalStyle.buttonWrapper,
    ...globalStyle.modalButton,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUSES.alert,
  },
  cancelButtonText: {
    ...globalStyle.buttonText,
    fontWeight: '500',
  },
});
