import React from 'react';
import { View, Text } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Home = ({ navigation }) => (
  <View style={tw('flex-1 bg-white')}>
    <Header title="Home" />
    <Text>Home Screen</Text>
    <Footer navigation={navigation} />
  </View>
);

export default Home;