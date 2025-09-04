import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';

const Profile = () => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const [username, setUsername] = useState('Guest');
  const [userImage, setUserImage] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      const storedName = await AsyncStorage.getItem('userName');
      const storedImage = await AsyncStorage.getItem('userImage');
      if (storedName) setUsername(storedName);
      if (storedImage) setUserImage(storedImage);
    };
    if (isFocused) {
      loadProfile();
    }
  }, [isFocused]);

  const handleLogout = async () => {
    try {
      await auth().signOut(); 
      navigation.replace('LoginScreen'); 
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileBox}>
        {userImage ? (
          <Image source={{ uri: userImage }} style={styles.avatar} />
        ) : (
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
            style={styles.avatar}
          />
        )}
        <Text style={styles.name}>{username || 'User'}</Text>

        <TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
          <Text style={styles.editText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.optionsContainer}>
          {[
            {
              title: 'Personal Info',
              icon: 'person',
              library: MaterialIcons,
              screen: 'PersonalInfo',
            },
            {
              title: 'Drop Location',
              icon: 'location-pin',
              library: Entypo,
              screen: 'DropLocation',
            },
            {
              title: 'Orders',
              icon: 'shopping-bag',
              library: Feather,
              screen: 'Orders',
            },
            {
              title: 'Favourite',
              icon: 'heart',
              library: FontAwesome,
              screen: 'Favourite',
            },
            {
              title: 'Notifications',
              icon: 'bell',
              library: Entypo,
              screen: 'Notifications',
            },
            {
              title: 'FAQs',
              icon: 'question-circle',
              library: FontAwesome,
              screen: 'FAQs',
            },
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.optionCard}
              onPress={() => navigation.navigate(item.screen)}
            >
              <View style={styles.row}>
                <item.library name={item.icon} size={22} color="#FF6600" />
                <Text style={styles.optionText}>{item.title}</Text>
              </View>
              <Feather name="chevron-right" size={22} color="#888" />
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={styles.logoutCard} onPress={handleLogout}>
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.replace('Home')}>
          <FontAwesome5 name="home" size={22} color="#000" />
          <Text style={styles.navText}>HOME</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.replace('Menu')}>
          <FontAwesome5 name="book-open" size={22} color="#000" />
          <Text style={styles.navText}>MENU</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.replace('Order')}>
          <MaterialIcons name="shopping-cart" size={24} color="#000" />
          <Text style={styles.navText}>CART</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="person" size={22} color="#FF6600" />
          <Text style={[styles.navText, { color: '#FF6600' }]}>PROFILE</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F7F7' },
  profileBox: { alignItems: 'center', marginVertical: 20 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#ccc',
    marginBottom: 10,
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  editText: {
    fontSize: 14,
    color: '#007BFF',
    marginTop: 6,
    textDecorationLine: 'underline',
  },
  scrollContent: { paddingBottom: 120 },
  optionsContainer: { paddingHorizontal: 20 },
  optionCard: {
    backgroundColor: '#fff',
    padding: 16,
    marginVertical: 6,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  optionText: { fontSize: 16, fontWeight: '500', color: '#333' },
  logoutCard: {
    backgroundColor: '#fff',
    padding: 16,
    marginTop: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: { color: 'red', fontWeight: 'bold' },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 8,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    paddingBottom: 45, // Matches HomeScreen padding for safe area
  },
  navItem: {
    alignItems: 'center',
    flex: 1,
  },
  navText: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
    fontWeight: 'bold',
  },
});