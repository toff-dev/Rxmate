import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';

const QuizCompleted = ({ navigation }) => (
  <View style={tw('flex-1 bg-white')}>
    <Header title="Quiz Completed" onBack={() => navigation.goBack()} />
    <Text>Congratulations! You've successfully completed your quiz</Text>
    <TouchableOpacity
      style={tw('mt-4 bg-blue-500 p-2 rounded')}
      onPress={() => navigation.navigate('Quiz')}
    >
      <Text style={tw('text-white')}>Open Quiz Page</Text>
    </TouchableOpacity>
  </View>
);

export default QuizCompleted;