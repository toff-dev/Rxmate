import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';
import CustomButton from '../components/CustomButton';

const Onboarding2 = ({ navigation }) => {
  const [email, setEmail] = useState('');

  const handleSignIn = () => {
    // Simulate login and navigate to the next screen (e.g., GeneralDetails)
    navigation.navigate('GeneralDetails', { onLogin: (email) => console.log('Logged in with:', email) });
  };

  return (
    <View style={tw('flex-1 justify-center items-center bg-white')}>
      <Header title="Onboarding 2" onBack={() => navigation.goBack()} />
      <Text style={tw('text-lg mb-4')}>Welcome to Rxmate</Text>
      <Text style={tw('text-center mb-4')}>Enter your email and enter</Text>
      <TextInput
        style={tw('border border-gray-300 p-2 m-2 w-3/4 rounded')}
        value={email}
        onChangeText={setEmail}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <CustomButton title="Sign In" onPress={handleSignIn} style="mt-4" />
    </View>
  );
};

export default Onboarding2;