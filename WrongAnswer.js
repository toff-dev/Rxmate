import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';

const WrongAnswer = ({ navigation }) => (
  <View style={tw('flex-1 bg-white')}>
    <Header title="Wrong Answer" onBack={() => navigation.goBack()} />
    <Text>Wrong Answer Screen</Text>
    <TouchableOpacity
      style={tw('mt-4 bg-blue-500 p-2 rounded')}
      onPress={() => navigation.navigate('QuizCompleted')}
    >
      <Text style={tw('text-white')}>Proceed</Text>
    </TouchableOpacity>
  </View>
);

export default WrongAnswer;