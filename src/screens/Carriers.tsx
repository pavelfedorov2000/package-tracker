import { useState, useEffect } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ImageBackground } from '../ui/ImageBackground';
import { IMAGES } from '../../assets/images';
import { Carrier } from '../components/Carrier';
import { SearchField } from '../components/SearchField';
import { Offsets } from '../enum/theme/offset';
import { useActions } from '../hooks/useActions';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { Header } from '../navigation/Header';
import { globalStyle } from '../styles/style';
import { Spinner } from '../ui/Spinner';

export const Carriers = () => {
    const { fetchCarriers } = useActions();
    const { loading, carriers } = useTypedSelector((state) => state.carriersReducer);
    const [inputText, setInputText] = useState('');

    const filteredCarriers = carriers?.filter((carrier) =>
        carrier.title.toUpperCase().includes(inputText.toUpperCase()),
    );

    useEffect(() => {
        fetchCarriers();
    }, []);

    if (loading) {
        return <Spinner />;
    }

    return (
        <View style={{ flex: 1 }}>
            <ImageBackground source={IMAGES.bgMain} style={globalStyle.appBg}>
                <Header title='Choosing a carrier' />
                <SearchField setInputText={setInputText} value={inputText} placeholder='Search a carrier' />
                <View style={styles.container}>
                    <View style={styles.main}>
                        <FlatList style={styles.list} data={filteredCarriers} renderItem={({ item }) => <Carrier {...item} />} />
                    </View>
                </View>
            </ImageBackground >
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center'
    },
    main: {
        flex: 1,
        marginTop: Offsets.XXXS
    },
    list: {
        paddingTop: Offsets.M
    }
});