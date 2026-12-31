import { View } from 'react-native';

import { usePackageForm, usePackageFormActions } from '../../model';

import { InputField } from '@shared/ui';
import { COLORS } from '@shared/constants';

import { styles } from './TitleField.styles';

export const TitleField = () => {
  const { userTitle } = usePackageForm();
  const { setUserTitle } = usePackageFormActions();

  return (
    <View style={styles.field}>
      <InputField
        onChange={setUserTitle}
        value={userTitle}
        placeholder='Title'
        placeholderTextColor={COLORS.gray}
      />
    </View>
  );
};
