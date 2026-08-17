import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Modal,
  Alert, // Import Alert
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import UploadImageSection from '../Component/UploadImageSection';
import {color} from '../constant/Colors';
import Feather from 'react-native-vector-icons/Feather';

const ProfileScreen = () => {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [answer, setAnswer] = useState('');
  const [openLog, setOpenLog] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  const navigation = useNavigation();

  useEffect(() => {
    getDetails();
  }, []);

  const getDetails = async () => {
    try {
      const storedUserData = await AsyncStorage.getItem('userData');

      if (storedUserData) {
        const userData = JSON.parse(storedUserData);

        setName(userData.userName);
        setNumber(userData.mobileNum);
        setEmail(userData.email);
        setPassword(userData.password);
        setAnswer(userData.password);

        console.log('first', userData);
      }
    } catch (error) {
      console.log('Error retrieving user data:', error);
    }
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  const logoutBtnAction = () => {
    setOpenLog(true);
  };

  const toggleDeleteModal = async () => {
    setOpenLog(false);

    try {
      await AsyncStorage.clear();
      navigation.navigate('BioMetricScreen');
    } catch (error) {
      console.log('Error clearing data:', error);
    }
  };

  const togglecancelModal = () => {
    setOpenLog(false);
  };

  return (
    <View style={{flex: 1, backgroundColor: color.primaryColor}}>
      <View style={styles.otpView}>
        <TouchableOpacity
          onPress={handleGoBack}
          style={{
            borderRadius: 10,
            padding: 6,
            borderWidth: 1,
          }}>
          <AntDesign name={'arrowleft'} size={28} color={'black'} />
        </TouchableOpacity>
        <Text style={styles.title}>ProfileScreen</Text>
      </View>

      <UploadImageSection />

      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Name :</Text>
          <Text style={styles.value}>{name}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Email :</Text>
          <Text style={styles.value}>{email}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Mobile Number :</Text>
          <Text style={styles.value}>{number}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Password :</Text>
          <Text style={styles.value}>
            {showPassword ? password : '•'.repeat(password.length)}
          </Text>
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Feather
              name={showPassword ? 'eye-off' : 'eye'}
              size={18}
              color="red"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Answer :</Text>
          <Text style={styles.value}>
            {showAnswer ? answer : '•'.repeat(answer.length)}
          </Text>
          <TouchableOpacity onPress={() => setShowAnswer(!showAnswer)}>
            <Feather
              name={showAnswer ? 'eye-off' : 'eye'}
              size={18}
              color="red"
            />
          </TouchableOpacity>
        </View>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignSelf: 'center',
          alignItems: 'center',
        }}>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'red',
            padding: 10,
            borderRadius: 20,
            gap: 8,
          }}
          onPress={() => navigation.navigate('EmailVarifyScreen')}>
          <Text style={{fontSize: 16, fontWeight: 'bold', color: 'white'}}>
            Edit
          </Text>

          <AntDesign name={'edit'} size={18} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => logoutBtnAction()}>
          <Text style={{fontSize: 16, fontWeight: 'bold', color: 'white'}}>
            Logout
          </Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={openLog}
        animationType="slide"
        transparent
        onRequestClose={toggleDeleteModal}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>
              Are you sure you want to delete your entry?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={toggleDeleteModal}>
                <Text style={styles.yesButton}>Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={togglecancelModal}>
                <Text style={styles.cancelButton}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  otpView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    padding: 5,
    marginTop: 2,
    marginLeft: 10,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  label: {
    color: 'black',
    fontSize: 14,
    fontWeight: 'bold',
  },
  value: {
    color: 'black',
    fontSize: 14,
    fontWeight: 'bold',
  },
  logoutButton: {
    margin: 20,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    padding: 10,
    backgroundColor: 'red',
    borderRadius: 20,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '80%',
    alignSelf: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    elevation: 5,
  },
  modalText: {
    fontSize: 14,
    marginBottom: 20,
    color: 'black',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  cancelButton: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    padding: 10,
    backgroundColor: 'gray',
    borderRadius: 10,
  },
  yesButton: {
    padding: 10,
    backgroundColor: 'red',
    borderRadius: 10,
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
