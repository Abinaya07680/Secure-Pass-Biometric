import {StyleSheet, Text, View, TouchableOpacity, Alert} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {
  CodeField,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {color} from '../constant/Colors';

const PinScreen = () => {
  //   const phnnumber = mobileNumber?.number;
  const navigation = useNavigation();

  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({value, cellCount: 4});
  const [props, getCell] = useClearByFocusCell({
    value,
    setValue,
  });
  const [userData, setUserData] = useState(null);

  const handleCodeChange = code => {
    setValue(code);
  };

  const validation = async () => {
    try {
      const storedUserData = await AsyncStorage.getItem('userData');

      if (storedUserData) {
        const userData = JSON.parse(storedUserData);

        if (value === userData.password) {
          const answer = await AsyncStorage.getItem('QusAnswer');
          if (answer) {
            navigation.navigate('AnswerScreen');
          } else {
            navigation.navigate('QuestionAnswerScreen');
          }
        } else {
          Alert.alert('Enter Valid PIN');
        }
      } else {
        Alert.alert('User data not found');
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const renderCell = ({index, symbol, isFocused}) => (
    <Text key={index} style={[styles.cell, isFocused && styles.focusCell]}>
      {symbol || (isFocused ? <Cursor /> : null)}
    </Text>
  );

  const Cursor = () => <View style={styles.cursor} />;

  return (
    <View style={{flex: 1, backgroundColor: color.primaryColor}}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
          alignItems: 'center',
        }}>
        <TouchableOpacity
          style={{
            margin: 5,
            borderWidth: 1,
            width: 45,
            height: 45,
            borderRadius: 10,
            justifyContent: 'center',
            alignItems: 'center',
            margin: 20,
          }}
          onPress={() => navigation.goBack()}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <AntDesign name={'left'} color="black" size={20} />
          </TouchableOpacity>
        </TouchableOpacity>
        <View style={{flexGrow: 1, marginLeft: -50}}>
          <Text
            style={{
              color: 'black',
              fontWeight: 'bold',
              textAlign: 'center',
              fontSize: 20,
            }}>
            Pin Screen
          </Text>
        </View>
      </View>

      {/* <Text style={styles.mobileNumText}>+91 {phnnumber}</Text> */}
      <View
        style={{
          margin: 10,
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}>
        <Text style={{fontWeight: 'bold', fontSize: 20, color: 'black'}}>
          Enter Your Pass Code
        </Text>
      </View>

      <View style={{marginHorizontal: 30}}>
        <CodeField
          ref={ref}
          {...props}
          value={value}
          onChangeText={handleCodeChange}
          cellCount={4}
          rootStyle={styles.codeFieldRoot}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          renderCell={renderCell}
        />
      </View>

      {/* <View
        style={{
          flexDirection: 'row',
          marginHorizontal: 10,
          gap: 10,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 20,
        }}>
        <Text style={styles.contentText2}>
          Didn't you receive any code? Click
        </Text>
        <TouchableOpacity style={styles.resentBtn}>
          <Text style={{color: 'black', fontWeight: 'bold'}}>Resend</Text>
        </TouchableOpacity>
      </View> */}

      <TouchableOpacity style={styles.confirmBtn} onPress={() => validation()}>
        <Text style={{color: 'black', fontWeight: 'bold'}}>Confirm</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PinScreen;

const styles = StyleSheet.create({
  cell: {
    width: 50,
    height: 50,
    lineHeight: 38,
    fontSize: 24,
    borderWidth: 2,
    borderColor: '#00000030',
    textAlign: 'center',
    margin: 4,
    borderRadius: 8,
    backgroundColor: 'white',
    padding: 5,
    marginTop: 20,
    color: 'black',
  },
  focusCell: {
    borderColor: 'black',
    textAlign: 'center',
  },
  cursor: {
    width: 2,
    height: 20,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contextText: {
    textAlign: 'center',
    marginTop: 20,
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
  },
  mobileNumText: {
    textAlign: 'center',
    marginTop: 10,
    color: 'black',
    fontSize: 14,
  },
  contentText2: {
    textAlign: 'center',
    color: 'black',
    fontSize: 14,
  },
  resentBtn: {
    width: 80,
    height: 30,
    backgroundColor: 'pink',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmBtn: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    width: '80%',
    height: 50,
    marginTop: 40,
    borderRadius: 10,
  },
  codeFieldRoot: {
    borderColor: 'white',
  },
});
