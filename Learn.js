import React from 'react';
import { View, Text, FlatList } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Learn = ({ navigation }) => {
  const data = ['Respiratory Conditions', 'Respiratory Conditions', 'Respiratory Conditions'];

  return (
    <View style={tw('flex-1 bg-white')}>
      <Header title="Learn" />
      <FlatList
        data={data}
        renderItem={({ item }) => <Text style={tw('p-2')}>{item}</Text>}
        keyExtractor={(item, index) => index.toString()}
      />
      <Footer navigation={navigation} />
    </View>
  );
};

export default Learn;