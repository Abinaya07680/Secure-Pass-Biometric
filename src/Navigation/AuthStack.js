import {StyleSheet} from 'react-native';
import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import BioMetricScreen from '../Screen/BioMetricScreen';
import EmailVarifyScreen from '../Screen/EmailVarifyScreen';
import SplashScreen from '../Screen/SplashScreen';
import PinScreen from '../Screen/PinScreen';
import QuestionAnswerScreen from '../Screen/QuestionAnswerScreen';
import AddTodoScreen from '../Screen/AddTodoScreen';
import HomeScreen from '../Screen/HomeScreen';
import TodoApp from '../Screen/TodoApp';
import AnswerScreen from '../Screen/AnswerScreen';
import ProfileScreen from '../Screen/ProfileScreen';

const AuthStack = () => {
  const Stack = createStackNavigator();

  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="BioMetricScreen" component={BioMetricScreen} />
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="EmailVarifyScreen" component={EmailVarifyScreen} />
      <Stack.Screen name="PinScreen" component={PinScreen} />
      <Stack.Screen
        name="QuestionAnswerScreen"
        component={QuestionAnswerScreen}
      />
      <Stack.Screen name="AddTodoScreen" component={AddTodoScreen} />
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="TodoApp" component={TodoApp} />
      <Stack.Screen name="AnswerScreen" component={AnswerScreen} />
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
    </Stack.Navigator>
  );
};

export default AuthStack;

const styles = StyleSheet.create({});
