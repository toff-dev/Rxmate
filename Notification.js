import React from 'react';
import { View, Text } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Notification = ({ navigation }) => (
  <View style={tw('flex-1 bg-white')}>
    <Header title="Notification" />
    <Text>Notification Screen</Text>
    <Footer navigation={navigation} />
  </View>
);

export default Notification;