import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {color} from '../constant/Colors';

const AnswerScreen = () => {
  const [number, setnumber] = useState('');
  const age = 'Techno Tackle';
  const navigation = useNavigation();

  const staticAge = text => {
    setnumber(text);
  };

  const checkAge = async () => {
    const ans = await AsyncStorage.getItem('QusAnswer');

    if (number == ans) {
      navigation.navigate('HomeScreen');
    } else {
      Alert.alert("Answer doesn't match");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: color.primaryColor,
        alignItems: 'center',
      }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
          paddingHorizontal: 5,
          alignItems: 'center',
        }}>
        <View
          style={{
            margin: 5,
            borderWidth: 1,
            width: 40,
            height: 40,
            borderRadius: 10,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <AntDesign name={'left'} color="black" size={20} />
          </TouchableOpacity>
        </View>
        <Text
          style={{
            color: 'black',
            fontWeight: 'bold',
            textAlign: 'center',
            fontSize: 18,
          }}>
          Answer Screen
        </Text>
        <Text></Text>
        <Text></Text>
      </View>

      <View
        style={{
          margin: 10,
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}>
        <Text style={{fontWeight: 'bold', fontSize: 20, color: 'black'}}>
          Enter Your Working Company
        </Text>
      </View>

      <TextInput
        value={number}
        onChangeText={staticAge}
        placeholder="Enter Your Company Name..."
        placeholderTextColor={'gray'}
        style={{
          backgroundColor: 'white',
          width: '90%',
          borderRadius: 20,
          padding: 15,
          marginTop: 20,
          color: 'black',
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,

          elevation: 5,
        }}
      />

      <TouchableOpacity
        onPress={() => checkAge()}
        style={{
          backgroundColor: 'white',
          width: '70%',
          height: 50,
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 20,
          borderRadius: 25,
        }}>
        <Text style={{color: 'black', fontWeight: 'bold', fontSize: 14}}>
          Continue
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default AnswerScreen;

const styles = StyleSheet.create({});
