import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';
import CustomButton from '../components/CustomButton';

const SplashScreen = ({ navigation, route }) => {
  const [email, setEmail] = useState('');
  const { onLogin } = route.params || {};

  const handleSignIn = () => {
    if (onLogin) onLogin(email);
    navigation.navigate('Onboarding1');
  };

  return (
    <View style={tw('flex-1 justify-center items-center bg-white')}>
      <Header title="Rxmate" />
      <Text style={tw('text-lg')}>Welcome to Rxmate</Text>
      <TextInput
        style={tw('border p-2 m-2 w-3/4 rounded')}
        value={email}
        onChangeText={setEmail}
        placeholder="Enter Email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <CustomButton title="Sign In" onPress={handleSignIn} />
      <CustomButton title="Continue With Google" onPress={handleSignIn} style="bg-gray-500" />
    </View>
  );
};

export default SplashScreen;