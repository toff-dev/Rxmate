import React from 'react';
import { View, Text, FlatList } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Search = ({ navigation }) => {
  const data = ['Tapazole', 'Tapentadol', 'Tapeworm Infestation', 'Tapinarof', 'Ankle Taping and Bracing'];

  return (
    <View style={tw('flex-1 bg-white')}>
      <Header title="Search" />
      <FlatList
        data={data}
        renderItem={({ item }) => <Text style={tw('p-2')}>{item}</Text>}
        keyExtractor={item => item}
      />
      <Footer navigation={navigation} />
    </View>
  );
};

export default Search;