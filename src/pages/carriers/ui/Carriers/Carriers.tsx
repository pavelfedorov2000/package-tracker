import { FlatList, View } from 'react-native';

import { usePackageFormActions } from '@features/package-form';
import { CarrierItem, useCarrierSearch } from '@features/select-carrier';
import { TCarrier } from '@entities/carrier';
import { CARRIERS_TEXTS } from './constants';

import { Header, ImageBackground, SearchField, Spinner } from '@shared/ui';
import { SCREENS, TScreenProps } from '@shared/routes';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './Carriers.styles';

export const Carriers = ({
  navigation,
}: TScreenProps<typeof SCREENS.carriers>) => {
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
        <Header title={CARRIERS_TEXTS.title} />
        <SearchField
          setInputText={setSearchText}
          value={searchText}
          placeholder={CARRIERS_TEXTS.searchPlaceholder}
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
