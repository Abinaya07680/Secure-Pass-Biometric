import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {color} from '../constant/Colors';

const EmailVarifyScreen = () => {
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNum, setMobileNum] = useState('');
  const [password, setPassword] = useState('');
  const [conformPassword, setConformPassword] = useState('');

  const navigation = useNavigation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedUserData = await AsyncStorage.getItem('userData');

        if (storedUserData) {
          const userData = JSON.parse(storedUserData);
          setUserName(userData.userName || '');
          setEmail(userData.email || '');
          setMobileNum(userData.mobileNum || '');
          setPassword(userData.password || '');
          setConformPassword(userData.conformPassword || '');
        }
      } catch (error) {
        console.log('Error fetching user data:', error);
      }
    };

    fetchData();
  }, []);

  const registerBtn = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!userName.trim()) {
      Alert.alert('Enter Your Name');
    } else if (!email.trim()) {
      Alert.alert('Enter Your Email');
    } else if (!emailRegex.test(email.trim())) {
      Alert.alert('Enter a valid Email');
    } else if (!mobileNum.trim()) {
      Alert.alert('Enter Your Mobile Number');
    } else if (mobileNum.length !== 10) {
      Alert.alert('Enter 10 Digit Mobile Number');
    } else if (password.length !== 4) {
      Alert.alert('Enter 4 Digit Password');
    } else if (conformPassword.length !== 4) {
      Alert.alert('Enter 4 Digit Confirm Password');
    } else if (!password.trim()) {
      Alert.alert('Enter Password');
    } else if (!conformPassword.trim()) {
      Alert.alert('Enter Confirm Password');
    } else if (password !== conformPassword) {
      Alert.alert("Password doesn't match");
    } else {
      const userData = {
        userName,
        email,
        mobileNum,
        password,
        conformPassword,
      };

      try {
        await AsyncStorage.setItem('userData', JSON.stringify(userData));
      } catch (error) {
        console.log('Error saving user data:', error);
      }

      navigation.navigate('PinScreen');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.backButton}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AntDesign name={'left'} color="black" size={20} />
        </TouchableOpacity>
      </View>

      <View style={styles.headerTextView}>
        <Text style={styles.headerText}>Hello! Enter Your Details</Text>
      </View>

      <View style={styles.textFieldView}>
        <TextInput
          style={styles.inputFields}
          onChangeText={setUserName}
          value={userName}
          placeholder="User name"
          placeholderTextColor={'gray'}
        />
        <TextInput
          style={styles.inputFields}
          onChangeText={setEmail}
          value={email}
          placeholder="Email"
          placeholderTextColor={'gray'}
        />
        <TextInput
          style={styles.inputFields}
          onChangeText={setMobileNum}
          value={mobileNum}
          placeholder="Mobile Number"
          placeholderTextColor={'gray'}
          keyboardType="number-pad"
          maxLength={10}
        />
        <TextInput
          style={styles.inputFields}
          onChangeText={setPassword}
          value={password}
          placeholder="Password"
          placeholderTextColor={'gray'}
          keyboardType="number-pad"
          maxLength={4}
        />
        <TextInput
          style={styles.inputFields}
          onChangeText={setConformPassword}
          value={conformPassword}
          placeholder="Confirm Password"
          placeholderTextColor={'gray'}
          keyboardType="number-pad"
          maxLength={4}
        />
      </View>

      <View style={styles.registerBtnView}>
        <TouchableOpacity onPress={registerBtn}>
          <Text style={styles.registerText}>Register</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default EmailVarifyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.primaryColor,
  },
  backButton: {
    width: 45,
    height: 45,
    marginTop: 10,
    marginLeft: 10,
  },
  headerTextView: {
    width: '80%',
    marginLeft: 10,
    marginTop: 10,
  },
  headerText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000000',
  },
  textFieldView: {
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 20,
  },
  inputFields: {
    backgroundColor: 'white',
    width: '90%',
    height: 50,
    borderRadius: 10,
    padding: 10,
    color: 'black',
    marginBottom: 10,
  },
  registerBtnView: {
    width: '80%',
    height: 50,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 23,
  },
  registerText: {
    color: 'black',
    fontWeight: 'bold',
  },
});
