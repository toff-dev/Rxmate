import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';
import CustomButton from '../components/CustomButton';

const ForceUpdate = ({ navigation }) => (
  <View style={tw('flex-1 justify-center items-center bg-white')}>
    <Header title="force update" onBack={() => navigation.goBack()} />
    <Text>We are better than ever</Text>
    <Text>This version of the application is no longer supported.</Text>
    <CustomButton title="UPDATE APP" onPress={() => console.log('Update App')} style="mt-4" />
  </View>
);

export default ForceUpdate;