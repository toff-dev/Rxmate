import React from 'react';
import { View, Text } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';

const Onboarding1 = ({ navigation }) => (
  <View style={tw('flex-1 justify-center items-center bg-white')}>
    <Header title="Onboarding 2" onBack={() => navigation.goBack()} />
    <Text>Welcome to Rxmate</Text>
    <Text>Enter your email and enter</Text>
  </View>
);

export default Onboarding1;