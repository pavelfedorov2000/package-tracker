import { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';

import { Carrier } from '../../components/Carrier';
import { useActions } from '../../hooks/useActions';
import { useTypedSelector } from '../../hooks/useTypedSelector';

import { Header, ImageBackground, SearchField, Spinner } from '@shared/ui';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './Carriers.styles';

export const Carriers = () => {
  const { fetchCarriers } = useActions();
  const { loading, carriers } = useTypedSelector(
    (state) => state.carriersReducer,
  );
  const [inputText, setInputText] = useState('');

  const filteredCarriers = carriers.filter((carrier) =>
    carrier.title.toUpperCase().includes(inputText.toUpperCase()),
  );

  useEffect(() => {
    fetchCarriers();
  }, [fetchCarriers]);

  if (loading) {
    return <Spinner />;
  }

  return (
    <View style={globalStyle.screen}>
      <ImageBackground source={IMAGES.bgMain} style={globalStyle.appBg}>
        <Header title='Choosing a carrier' />
        <SearchField
          setInputText={setInputText}
          value={inputText}
          placeholder='Search a carrier'
        />
        <View style={styles.container}>
          <View style={styles.main}>
            <FlatList
              style={styles.list}
              data={filteredCarriers}
              renderItem={({ item }) => <Carrier {...item} />}
            />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};
