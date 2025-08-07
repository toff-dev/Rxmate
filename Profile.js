import React from 'react';
import { View, Text } from 'react-native';
import tw from 'tailwind-rn';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Profile = ({ navigation }) => (
  <View style={tw('flex-1 bg-white')}>
    <Header title="Profile" />
    <Text>Profile Information</Text>
    <Footer navigation={navigation} />
  </View>
);

export default Profile;