import { FlatList, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { usePackageFormActions } from '@features/package-form';
import { CarrierItem, useCarrierSearch } from '@features/select-carrier';
import { TCarrier } from '@entities/carrier';

import { Header, ImageBackground, SearchField, Spinner } from '@shared/ui';
import { SCREENS, TRootStackParamList } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './Carriers.styles';

type Props = NativeStackScreenProps<
  TRootStackParamList,
  typeof SCREENS.carriers
>;

export const Carriers = ({ navigation }: Props) => {
  const { foundCarriers, isLoading, searchText, setSearchText } =
    useCarrierSearch();
  const { setCarrier } = usePackageFormActions();

  const handleSelect = (carrier: TCarrier) => {
    setCarrier(carrier);
    navigation.goBack();
  };

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <View style={globalStyle.screen}>
      <ImageBackground source={IMAGES.bgMain} style={globalStyle.appBg}>
        <Header title='Choosing a carrier' />
        <SearchField
          setInputText={setSearchText}
          value={searchText}
          placeholder='Search a carrier'
        />
        <View style={styles.container}>
          <View style={styles.main}>
            <FlatList
              style={styles.list}
              data={foundCarriers}
              renderItem={({ item }) => (
                <CarrierItem carrier={item} onSelect={handleSelect} />
              )}
            />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};
