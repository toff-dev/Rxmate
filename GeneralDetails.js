import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';
import CustomButton from '../components/CustomButton';

const GeneralDetails = ({ navigation, route }) => {
  const [otp, setOtp] = useState('');
  const { onLogin } = route.params || {};

  const handleVerify = () => {
    if (onLogin) onLogin('verified@example.com');
    navigation.navigate('Home');
  };

  return (
    <View style={tw('flex-1 justify-center items-center bg-white')}>
      <Header title="General Details" onBack={() => navigation.goBack()} />
      <Text>OTP Verification</Text>
      <Text>Enter the verification code we just sent to your email address</Text>
      <TextInput
        style={tw('border p-2 m-2 w-1/2 text-center rounded')}
        value={otp}
        onChangeText={setOtp}
        keyboardType="numeric"
        maxLength={6}
      />
      <CustomButton title="Verify" onPress={handleVerify} />
      <Text style={tw('mt-2 text-blue-500')}>Didn't receive a code? Resend</Text>
    </View>
  );
};

export default GeneralDetails;