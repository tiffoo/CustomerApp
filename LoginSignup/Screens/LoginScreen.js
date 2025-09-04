import React, { useState } from 'react';
import {
  FlatList,
  Image,
  Modal,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import LoginSuccessModal from './LoginSuccessModal';
import { styles } from '../styles/loginSignup.styles';
import auth from '@react-native-firebase/auth';
import Icon from 'react-native-vector-icons/MaterialIcons';

const countries = [
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+1', flag: '🇺🇸', name: 'USA' },
  { code: '+44', flag: '🇬🇧', name: 'UK' },
];

const LoginScreen = ({ navigation }) => {
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [showModal, setShowModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const showToast = (message) => {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      showToast('Enter both email and password');
      return;
    }

    try {
      await auth().signInWithEmailAndPassword(email, password);
      setShowSuccessModal(true);

      setTimeout(() => {
        setShowSuccessModal(false);
        navigation.replace('Home');
      }, 2000);
    } catch (error) {
      console.error('Login failed:', error.message);
      showToast('Invalid email or password');
    }
  };

  const sendOTP = async () => {
    if (!phone || phone.length < 8) {
      showToast('Enter a valid phone number');
      return;
    }

    const fullPhoneNumber = `${selectedCountry.code}${phone}`;
    console.log('📞 Full phone number:', fullPhoneNumber);

    try {
      const confirmation = await auth().signInWithPhoneNumber(fullPhoneNumber);
      console.log('✅ OTP confirmation object:', confirmation);
      showToast('OTP sent to your phone');
      navigation.navigate('OtpScreen', { phoneNumber: fullPhoneNumber, confirm: confirmation });
    } catch (error) {
      console.error('❌ Error sending OTP:', error);
      showToast('Failed to send OTP. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { marginTop: 50 }]}>
        <Text style={styles.heading}>Welcome To</Text>
        <Image
          source={require('../../LoginSignup/assets/images/icon.png')}
          style={styles.logo}
        />
      </View>
      <Text style={styles.subtitle}>INDIA'S BEST TIFFIN SERVICE APP</Text>

      <View style={styles.phoneInputContainer}>
        <TouchableOpacity onPress={() => setShowModal(true)}>
          <Text style={styles.countryCode}>
            {selectedCountry.flag} {selectedCountry.code}
          </Text>
        </TouchableOpacity>
        <TextInput
          placeholder="Enter phone number"
          keyboardType="phone-pad"
          style={styles.phoneInput}
          value={phone}
          onChangeText={setPhone}
        />
      </View>

      <TouchableOpacity style={styles.continueButton} onPress={sendOTP}>
        <Text style={styles.buttonText}>CONTINUE WITH PHONE</Text>
      </TouchableOpacity>

      <Modal visible={showModal} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ backgroundColor: '#fff', width: '80%', borderRadius: 10, padding: 20 }}>
            <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>Select Country</Text>
            <FlatList
              data={countries}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    setSelectedCountry(item);
                    setShowModal(false);
                  }}
                  style={{ paddingVertical: 10 }}
                >
                  <Text style={{ fontSize: 16 }}>{item.flag} {item.name} ({item.code})</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

      <Text style={styles.or}>OR</Text>

      <View style={styles.emailInputContainer}>
        <TextInput
          placeholder="Enter email"
          keyboardType="email-address"
          style={styles.phoneInput}
          value={email}
          onChangeText={setEmail}
        />
      </View>

      <View style={styles.emailInputContainer}>
        <TextInput
          placeholder="Enter password"
          secureTextEntry={!showPassword}
          style={[styles.phoneInput, { flex: 1 }]}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)}>
          <Icon name={showPassword ? 'visibility-off' : 'visibility'} size={24} color="#666" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.continueButton} onPress={handleLogin}>
        <Text style={styles.buttonText}>CONTINUE WITH EMAIL</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        BY CONTINUING, YOU AGREE TO OUR{'\n'}
        TERMS OF SERVICE PRIVACY POLICY CONTENT POLICY
      </Text>

      <LoginSuccessModal
        visible={showSuccessModal}
        onContinue={() => {
          setShowSuccessModal(false);
          navigation.replace('Home');
        }}
      />
    </View>
  );
};

export default LoginScreen;