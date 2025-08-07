import React from 'react';
import { View, Text, FlatList } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Feed = ({ navigation }) => {
  const data = [
    { id: '1', title: 'New Administration Routes for Adrenaline in Anaphylaxis' },
    { id: '2', title: 'New Administration Routes for Adrenaline in Anaphylaxis' },
  ];

  return (
    <View style={tw('flex-1 bg-white')}>
      <Header title="Feed" />
      <FlatList
        data={data}
        renderItem={({ item }) => <Text style={tw('p-2')}>{item.title}</Text>}
        keyExtractor={item => item.id}
      />
      <Footer navigation={navigation} />
    </View>
  );
};

export default Feed;