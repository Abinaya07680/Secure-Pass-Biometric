import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Modal,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {color} from '../constant/Colors';

const UploadImageSection = () => {
  const [img, setImg] = useState(null);

  useEffect(() => {
    // Retrieve the image URI from AsyncStorage
    getImageProfile();
  }, []);

  // Function to store the image URI in AsyncStorage
  const storeImageProfile = async uri => {
    try {
      await AsyncStorage.setItem('ProfileImage', uri);
    } catch (error) {
      console.error('Error storing image URI in AsyncStorage:', error);
    }
  };

  // Function to retrieve the image URI from AsyncStorage
  const getImageProfile = async () => {
    try {
      const storedImageUri = await AsyncStorage.getItem('ProfileImage');
      setImg(storedImageUri || null);
    } catch (error) {
      console.error('Error reading image URI from AsyncStorage:', error);
    }
  };

  const openGallery = () => {
    setModalVisible(false);

    launchImageLibrary(
      {
        mediaType: 'photo',
        cameraType: 'back',
        quality: 1,
      },
      res => {
        if (res.assets && res.assets.length > 0) {
          const selectedImageUri = res.assets[0].uri;
          setImg(selectedImageUri);
          storeImageProfile(selectedImageUri); // Store the image URI
        }
      },
    );
  };

  const openCamera = () => {
    setModalVisible(false);

    launchCamera(
      {
        mediaType: 'photo',
        cameraType: 'front',
        quality: 1,
      },
      res => {
        if (res.assets && res.assets.length > 0) {
          const selectedImageUri = res.assets[0].uri;
          setImg(selectedImageUri);
          storeImageProfile(selectedImageUri); // Store the image URI
        }
      },
    );
  };

  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <View
        style={{
          width: 140,
          height: 140,
          borderRadius: 140,
          backgroundColor: '#8888',
          justifyContent: 'center',
          alignItems: 'center',
          alignSelf: 'center',
          top: 5,
        }}>
        <View style={styles.imageSection}>
          <Image source={{uri: img}} style={styles.image} />
        </View>
      </View>
      <View
        style={{
          width: 50,
          height: 50,
          borderRadius: 30,
          backgroundColor: color.primaryColor,
          justifyContent: 'center',
          alignItems: 'center',
          alignSelf: 'center',
          top: -30,
          right: -40,
        }}>
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 30,
            backgroundColor: '#8888',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <TouchableOpacity onPress={() => setModalVisible(true)}>
            <AntDesign name="edit" size={22} color="red" />
          </TouchableOpacity>

          <Modal
            animationType="fade"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}>
            <View
              style={{
                justifyContent: 'flex-end',
                alignItems: 'center',
                alignSelf: 'center',
                height: '100%',
                width: '100%',
                bottom: 20,
                justifyContent: 'center',
              }}>
              <View
                style={{
                  backgroundColor: 'white',
                  padding: 20,
                  borderRadius: 10,
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexDirection: 'column',
                  width: 200,

                  shadowColor: 'black',
                  shadowOffset: 10,

                  elevation: 10,
                  gap: 10,
                }}>
                <TouchableOpacity onPress={openGallery}>
                  <Text style={styles.textStyle}>Open Gallery</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={openCamera}>
                  <Text style={styles.textStyle}>Open Camera</Text>
                </TouchableOpacity>

                <Text
                  onPress={() => setModalVisible(false)}
                  style={styles.textStyle}>
                  Cancel
                </Text>
              </View>
            </View>
          </Modal>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 170,
    backgroundColor: color.primaryColor,
  },
  imageSection: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 134,
    height: 134,
    borderRadius: 75,
  },
  textStyle: {color: 'black', fontSize: 14, fontWeight: 'bold'},
});

export default UploadImageSection;
