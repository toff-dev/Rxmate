import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';
import axios from 'axios';
import CustomButton from '../components/CustomButton';

const TopicPage = ({ navigation }) => {
  const [topics, setTopics] = useState([]);
  const [selectedTopics, setSelectedTopics] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/topics')
      .then(response => setTopics(response.data))
      .catch(error => console.error(error));
  }, []);

  const handleStartQuiz = () => {
    navigation.navigate('StartQuiz', { topics: selectedTopics });
  };

  return (
    <View style={tw('flex-1 bg-white')}>
      <Header title="Topic Page" onBack={() => navigation.goBack()} />
      <Text>Custom Quiz</Text>
      <FlatList
        data={topics}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={tw('p-2 border-b')}
            onPress={() => setSelectedTopics([...selectedTopics, item.name])}
          >
            <Text>{item.name}</Text>
          </TouchableOpacity>
        )}
        keyExtractor={item => item.id.toString()}
      />
      <CustomButton title="Start Quiz" onPress={handleStartQuiz} style="mt-4" />
    </View>
  );
};

export default TopicPage;