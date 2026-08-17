import React, {useState, useEffect, useCallback} from 'react';
import {
  Alert,
  BackHandler,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {color} from '../constant/Colors';
import Clipboard from '@react-native-clipboard/clipboard';
import {Loader} from '../constant/Loader';

const HomeScreen = () => {
  const [textInputValue1, setTextInputValue1] = useState('');
  const [textInputValue2, setTextInputValue2] = useState('');
  const [displayedTextArray, setDisplayedTextArray] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingItemId, setEditingItemId] = useState(null);
  const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);
  const [passwordVisible, setpasswordVisible] = useState(false);
  const [isPasswordVisibleArray, setIsPasswordVisibleArray] = useState([]);
  const [isUserClicked, setIsUserClicked] = useState(false);
  const [placeholder1, setPlaceholder1] = useState('Enter Name');
  const [placeholder2, setPlaceholder2] = useState('Enter Password');
  const [isLoading, setIsLoading] = useState(false);
  const [taskName, setTaskName] = useState('');

  const navigation = useNavigation();

  useEffect(() => {
    loadStoredData();
  }, []);

  const loadStoredData = async () => {
    try {
      setIsLoading(true);
      const storedData = await AsyncStorage.getItem('passwordsData');
      if (storedData) {
        const data = JSON.parse(storedData);
        setDisplayedTextArray(data);
        setIsPasswordVisibleArray(Array(data.length).fill(false));
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveData = async data => {
    setIsLoading(false);
    try {
      await AsyncStorage.setItem('passwordsData', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const toggleDeleteModal = () => {
    setDeleteModalVisible(!isDeleteModalVisible);
  };

  const handleAddButtonPress = () => {
    if (isInputValid()) {
      const newItem = {
        id: isEditing ? editingItemId : Date.now(),
        text1: textInputValue1,
        text2: textInputValue2,
        taskName: taskName,
        backgroundColor: getRandomColor(),
        dateTime: new Date().toLocaleString(),
        isPasswordVisible: false,
      };

      if (isEditing) {
        setDisplayedTextArray(prevArray =>
          prevArray.map(item =>
            item.id === editingItemId ? {...newItem} : item,
          ),
        );
        setIsEditing(false);
        setEditingItemId(null);
      } else {
        setIsUserClicked(true);

        setDisplayedTextArray(prevArray => [...prevArray, newItem]);
      }

      setIsPasswordVisibleArray(prevArray => [...prevArray, false]);

      setTextInputValue1('');
      setTextInputValue2('');
      setTaskName('');

      saveData(displayedTextArray.concat(newItem));

      setIsUserClicked(false);
      setPlaceholder1('Enter Name');
      setPlaceholder2('Enter Password');
    } else {
      Alert.alert('Invalid input. Please check the Aadhar or PAN number.');
    }
  };

  const isInputValid = () => {
    return textInputValue1.trim() !== '' && textInputValue2.trim() !== '';
  };

  const handleDeleteButtonPress = id => {
    setDeleteModalVisible(true);
    setEditingItemId(id);
  };

  const handleDeleteConfirmed = () => {
    setDisplayedTextArray(prevArray =>
      prevArray.filter(item => item.id !== editingItemId),
    );
    setDeleteModalVisible(false);
    setEditingItemId(null);
    setTextInputValue1('');
    setTextInputValue2('');
    setTaskName('');
    setIsEditing(false);

    saveData(displayedTextArray.filter(item => item.id !== editingItemId));
  };

  const handleEditButtonPress = id => {
    setIsUserClicked(true);

    const itemToEdit = displayedTextArray.find(item => item.id === id);
    if (itemToEdit) {
      setTextInputValue1(itemToEdit.text1);
      setTextInputValue2(itemToEdit.text2);
      setTaskName(itemToEdit.taskName);
      setIsEditing(true);
      setEditingItemId(id);
    }
  };

  const getRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const togglePasswordVisibility = index => {
    setIsPasswordVisibleArray(prevArray => {
      const newArray = [...prevArray];
      newArray[index] = !newArray[index];
      return newArray;
    });
  };

  const renderPasswordText = (item, index) => {
    if (isPasswordVisibleArray[index] || passwordVisible) {
      return (
        <Text
          style={{
            color: 'white',
            fontWeight: 'bold',
            fontSize: 16,
          }}>
          {item.text2}
        </Text>
      );
    } else {
      const hiddenPassword = '\u2022'.repeat(item.text2.length);
      return (
        <Text
          style={{
            color: 'white',
            fontWeight: 'bold',
            fontSize: 16,
            textAlign: 'center',
          }}>
          {hiddenPassword}
        </Text>
      );
    }
  };

  const backPress = () => {
    BackHandler.exitApp();
  };

  useFocusEffect(
    useCallback(() => {
      BackHandler.addEventListener('hardwareBackPress', backPress);
      return () =>
        BackHandler.removeEventListener('hardwareBackPress', backPress);
    }),
  );

  const cancelButton = () => {
    setIsUserClicked(false);
  };

  const copyAction = item => {
    Clipboard.setString(item.text2);
    console.log('Password copied:', item.text2);
  };

  return (
    <View style={{flex: 1, backgroundColor: color.primaryColor}}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <Text
          style={{
            margin: 20,
            fontWeight: 'bold',
            color: 'black',
            fontSize: 20,
          }}>
          Save Your Passwords Here
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('ProfileScreen')}>
          <AntDesign
            name={'user'}
            size={20}
            color="red"
            style={{
              margin: 20,
              backgroundColor: 'white',
              padding: 10,
              borderRadius: 20,
            }}
          />
        </TouchableOpacity>
      </View>

      <Text
        style={{
          color: 'black',
          fontSize: 12,
          fontWeight: 'bold',
          marginTop: 10,
          marginHorizontal: 10,
        }}>
        Task Name
      </Text>
      <TextInput
        style={styles.textInput}
        onChangeText={text => setTaskName(text)}
        value={taskName}
        placeholder={placeholder1}
        placeholderTextColor={'gray'}
      />
      <Text
        style={{
          color: 'black',
          fontSize: 12,
          fontWeight: 'bold',
          marginTop: 10,
          marginHorizontal: 10,
        }}>
        UserName
      </Text>
      <TextInput
        style={styles.textInput}
        onChangeText={text => setTextInputValue1(text)}
        value={textInputValue1}
        placeholder={placeholder1}
        placeholderTextColor={'gray'}
      />
      <Text
        style={{
          color: 'black',
          fontSize: 12,
          fontWeight: 'bold',
          marginTop: 10,
          marginHorizontal: 10,
        }}>
        Password
      </Text>
      <TextInput
        style={styles.textInput}
        onChangeText={text => setTextInputValue2(text)}
        value={textInputValue2}
        placeholder={placeholder2}
        placeholderTextColor={'gray'}
      />
      <TouchableOpacity style={styles.addButton} onPress={handleAddButtonPress}>
        <AntDesign name={isEditing ? 'edit' : 'down'} size={16} color="black" />
        <Text style={{textAlign: 'center', color: 'black', fontWeight: 'bold'}}>
          {isEditing ? 'Edit' : 'Add'}
        </Text>
      </TouchableOpacity>

      <ScrollView
        style={{backgroundColor: 'white', margin: 8, borderRadius: 20}}>
        <View
          style={{
            alignSelf: 'center',
            marginTop: 20,
            width: '97%',
          }}>
          {displayedTextArray.map((item, index) => (
            <View
              key={item.id}
              style={{
                backgroundColor: item.backgroundColor,
                padding: 10,
                margin: 10,
                borderRadius: 20,
              }}>
              <View>
                <Text
                  style={{
                    color: 'white',
                    textAlign: 'center',
                    fontWeight: 'bold',
                    fontSize: 12,
                  }}>
                  {item.taskName}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}>
                    <Text
                      style={{
                        color: 'black',
                        fontWeight: 'bold',
                        fontSize: 12,
                      }}>
                      UserName:{' '}
                    </Text>
                    <Text
                      style={{
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: 16,
                      }}>
                      {item.text1}
                    </Text>
                  </View>
                  <View style={{flexDirection: 'row'}}>
                    <TouchableOpacity
                      onPress={() => handleDeleteButtonPress(item.id)}>
                      <AntDesign
                        name={'delete'}
                        color={'red'}
                        size={18}
                        style={{margin: 10}}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleEditButtonPress(item.id)}>
                      <AntDesign
                        name={'edit'}
                        color={'black'}
                        size={18}
                        style={{margin: 10}}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: '80%',
                }}>
                <Text
                  style={{
                    color: 'black',
                    fontWeight: 'bold',
                    fontSize: 12,
                  }}>
                  Password:{' '}
                </Text>
                {renderPasswordText(item, index)}
                <TouchableOpacity
                  style={{
                    marginHorizontal: 6,
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                    gap: 5,
                  }}
                  onPress={() => togglePasswordVisibility(index)}>
                  <Feather
                    name={isPasswordVisibleArray[index] ? 'eye' : 'eye-off'}
                    size={18}
                    color="red"
                  />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => copyAction(item)}>
                  <Feather name={'copy'} size={18} color="red" />
                </TouchableOpacity>
              </View>

              <Text
                style={{
                  color: 'white',
                  alignSelf: 'flex-end',
                  fontSize: 8,
                }}>
                {item.dateTime}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <Modal
        visible={isDeleteModalVisible}
        animationType="slide"
        transparent
        onRequestClose={toggleDeleteModal}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>
              Are you sure delete this entry?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={handleDeleteConfirmed}>
                <Text style={styles.logoutButton}>Delete</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={toggleDeleteModal}>
                <Text style={styles.cancelButton}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {isLoading && <Loader loading={isLoading} />}
    </View>
  );
};

const styles = StyleSheet.create({
  textInput: {
    width: '90%',
    backgroundColor: 'white',
    height: 50,
    alignSelf: 'center',
    borderRadius: 10,
    padding: 15,
    marginTop: 10,
    color: 'black',
  },
  addButton: {
    alignSelf: 'center',
    marginTop: 10,
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 20,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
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
  logoutButton: {
    color: 'white',
    fontSize: 14,
    padding: 10,
    backgroundColor: 'red',
    borderRadius: 10,
  },
  cancelButton: {
    color: 'white',
    fontSize: 14,
    padding: 10,
    backgroundColor: 'gray',
    borderRadius: 10,
  },
});

export default HomeScreen;
