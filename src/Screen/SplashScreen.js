import {Image, StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import {color} from '../constant/Colors';

const SplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    setTimeout(() => {
      navigation.replace('BioMetricScreen');
    }, 2000);
  });

  const retrieveData = async () => {
    try {
      if (value === 'true') {
        navigation.replace('Home');
      } else {
        navigation.replace('Login');
      }
    } catch (error) {
      // Error retrieving data
      navigation.replace('Login');
    }
  };

  return (
    <View style={styles.splashScreenView}>
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          alignSelf: 'center',
          height: '100%',
          gap: 20,
        }}>
        <Image
          source={require('../assets/SecureImage.jpg')}
          style={styles.splashImage}
        />
        <Text style={{fontSize: 24, fontWeight: 'bold', color: 'black'}}>
          SecureGuard
        </Text>
        <Text style={{fontSize: 16, fontWeight: 'bold', color: 'black'}}>
          Your Personal Information Vault
        </Text>
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  splashScreenView: {
    flex: 1,
    backgroundColor: color.primaryColor,
  },
  splashImage: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 100,
  },
});
