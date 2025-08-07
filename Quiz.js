import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';
import Footer from '../components/Footer';
import axios from 'axios';
import CustomButton from '../components/CustomButton';

const Quiz = ({ navigation }) => {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/quizzes')
      .then(response => setQuizzes(response.data))
      .catch(error => console.error(error));
  }, []);

  return (
    <View style={tw('flex-1 bg-white')}>
      <Header title="Quiz" />
      <Text>Quiz History</Text>
      <FlatList
        data={quizzes}
        renderItem={({ item }) => (
          <View style={tw('p-2')}>
            <Text>{item.title}</Text>
          </View>
        )}
        keyExtractor={item => item.id.toString()}
      />
      <CustomButton
        title="Create Custom Quiz"
        onPress={() => navigation.navigate('TopicPage')}
        style="mt-4"
      />
      <Footer navigation={navigation} />
    </View>
  );
};

export default Quiz;