import {StyleSheet, StatusBar} from 'react-native';
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import AuthStack from './src/Navigation/AuthStack';
import {color} from './src/constant/Colors';

const App = () => {
  return (
    <NavigationContainer>
      <StatusBar backgroundColor={color.primaryColor} />
      <AuthStack />
    </NavigationContainer>
  );
};

export default App;

const styles = StyleSheet.create({});
