import React from 'react';
import { View, Text } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';

const Overview = ({ navigation }) => (
  <View style={tw('flex-1 bg-white')}>
    <Header title="Overview" onBack={() => navigation.goBack()} />
    <Text>Pneumatic Retinopexy</Text>
  </View>
);

export default Overview;