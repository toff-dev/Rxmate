import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import tw from 'tailwind-rn';

const Header = ({ title, onBack }) => (
  <View style={tw('flex-row items-center p-4 bg-blue-500')}>
    {onBack && (
      <TouchableOpacity onPress={onBack} style={tw('mr-4')}>
        <Text style={tw('text-white')}>←</Text>
      </TouchableOpacity>
    )}
    <Text style={tw('text-white text-lg font-bold')}>{title}</Text>
  </View>
);

export default Header;