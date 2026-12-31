import { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';

import { IMAGES } from '../../../assets/images';
import { Carrier } from '../../components/Carrier';
import { SearchField } from '../../components/SearchField';
import { useActions } from '../../hooks/useActions';
import { useTypedSelector } from '../../hooks/useTypedSelector';
import { Header } from '../../navigation/Header';
import { globalStyle } from '../../styles/style';
import { ImageBackground } from '../../ui/ImageBackground';
import { Spinner } from '../../ui/Spinner';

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
