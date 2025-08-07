import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import tw from 'tailwind-rn';

const Footer = ({ navigation }) => (
  <View style={tw('flex-row justify-around p-4 bg-gray-200')}>
    <TouchableOpacity onPress={() => navigation.navigate('Feed')}>
      <Text style={tw('text-blue-500')}>Feed</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={() => navigation.navigate('Learn')}>
      <Text style={tw('text-blue-500')}>Learn</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={() => navigation.navigate('Quiz')}>
      <Text style={tw('text-blue-500')}>Quiz</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={() => navigation.navigate('Saved')}>
      <Text style={tw('text-blue-500')}>Saved</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
      <Text style={tw('text-blue-500')}>Profile</Text>
    </TouchableOpacity>
  </View>
);

export default Footer;