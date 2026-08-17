import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {StyleSheet, Text, View, TouchableOpacity, Image,Alert} from 'react-native';
import TouchID from 'react-native-touch-id';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import {color} from '../constant/Colors';

const BioMetricScreen = () => {
  const [biometryType, setBiometryType] = useState(null);
  const [loginSucess, setloginSucess] = useState(false);

  const navigation = useNavigation();

  const optionalConfigObject = {
    title: 'Authentication Required',
    imageColor: '#e00606',
    imageErrorColor: '#ff0000',
    sensorDescription: 'Touch sensor',
    sensorErrorDescription: 'Failed',
    cancelText: 'Cancel',
    fallbackLabel: 'Show Passcode',
    unifiedErrors: false,
    passcodeFallback: false,
  };

  const checkBiometric = async () => {
    try {
      const biometryType = await TouchID.isSupported();

      if (biometryType === 'FaceID') {
        Alert.alert('FaceID is supported.');
      } else {
        const optionalConfigObject = {};

        TouchID.authenticate('', optionalConfigObject).then(async success => {
          setloginSucess(true);

          const storedUserData = await AsyncStorage.getItem('userData');
          const userData = JSON.parse(storedUserData);

          if (userData && userData.password) {
            navigation.navigate('PinScreen');
          } else {
            navigation.navigate('EmailVarifyScreen');
          }
        });
      }
    } catch (error) {
      Alert.alert('Biometrics not supported or an error occurred.');
    }
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          alignSelf: 'center',
          marginTop: 20,
          backgroundColor: 'white',
          padding: 8,
          width: '90%',
          borderRadius: 10,
        }}>
        <Text
          style={{
            fontSize: 22,
            color: 'black',
            fontWeight: 'bold',
            textAlign: 'center',
          }}>
          Verification
        </Text>
      </View>

      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          alignSelf: 'center',
          flexGrow: 1,
        }}>
        <Text style={{color: 'black', fontSize: 20, fontWeight: 'bold'}}>
          Check Your Biometric
        </Text>

        <Image
          source={require('../assets/fingerPrintImage.jpg')}
          style={{
            width: 200,
            height: 200,
            justifyContent: 'center',
            borderRadius: 100,
            marginTop: 20,
          }}
        />

        <TouchableOpacity style={styles.button} onPress={checkBiometric}>
          {loginSucess ? (
            <Feather name="unlock" size={30} color="red" />
          ) : (
            <AntDesign name="unlock" size={30} color="red" />
          )}
        </TouchableOpacity>

        <Text style={{color: 'black', fontWeight: 'bold', lineHeight: 30}}>
          Click to unlock
        </Text>
      </View>
    </View>
  );
};

export default BioMetricScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.primaryColor,
  },
  text: {
    fontSize: 20,
    color: 'black',
    margin: 10,
  },
  button: {
    width: 60,
    height: 60,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 20,
    borderRadius: 30,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
});
