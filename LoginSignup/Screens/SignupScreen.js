import { useState, useEffect } from 'react';
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { styles } from '../../LoginSignup/styles/loginSignup.styles.js';
import auth from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { createUser } from '../../services/userService.js';
import firestore from '@react-native-firebase/firestore';

const countries = [
  { code: '+91', flag: '🇮🇳', name: 'India', length: 10 },
  { code: '+1', flag: '🇺🇸', name: 'USA', length: 10 },
  { code: '+44', flag: '🇬🇧', name: 'UK', length: 10 },
];

const SignupScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [showModal, setShowModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '372025065671-a7em4hkou48ei3gbjkbl417uaiee9nf8.apps.googleusercontent.com',
      offlineAccess: true,
    });
  }, []);

  const isValidEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPhone = phone =>
    new RegExp(`^[0-9]{${selectedCountry.length}}$`).test(phone);
  const isValidPassword = pwd =>
    pwd.length >= 8 &&
    /[A-Z]/.test(pwd) &&
    /[a-z]/.test(pwd) &&
    /[0-9!@#$%^&*(),.?":{}|<>]/.test(pwd);

  const saveUserData = async (user, extraData = {}) => {
    try {
      await firestore()
        .collection('users')
        .doc(user.uid)
        .set(
          {
            uid: user.uid,
            email: user.email,
            phone: extraData.phone || null,
            createdAt: firestore.FieldValue.serverTimestamp(),
            ...extraData, 
          },
          { merge: true }, 
        );
      console.log('User data saved to Firestore');
    } catch (err) {
      console.error('Error saving user data:', err);
    }
  };

  const handleSignup = async () => {
    if (!phone || !email || !password) {
      Toast.show({
        type: 'error',
        text1: 'Missing Fields',
        text2: 'Please fill in all fields',
      });
      return;
    }

    if (!isValidPhone(phone)) {
      Toast.show({
        type: 'error',
        text1: 'Invalid Phone',
        text2: `Phone must be ${selectedCountry.length} digits`,
      });
      return;
    }

    if (!isValidEmail(email)) {
      Toast.show({
        type: 'error',
        text1: 'Invalid Email',
        text2: 'Enter a valid email',
      });
      return;
    }

    if (!isValidPassword(password)) {
      Toast.show({
        type: 'error',
        text1: 'Weak Password',
        text2: 'Min 8 chars, with uppercase, lowercase & symbol/number',
      });
      return;
    }

    try {
      const userCredential = await auth().createUserWithEmailAndPassword(
        email,
        password,
      );
      const user = userCredential.user;

      // Save user data to Firestore
      await saveUserData(user, { phone });

      await user.sendEmailVerification();

      Toast.show({
        type: 'success',
        text1: 'Signup Successful 🎉',
        text2: 'A verification email has been sent. Redirecting to Home...',
      });

      setTimeout(() => {
        navigation.replace('Home');
      }, 2000);
    } catch (error) {
      console.error('Signup Error:', error);
      if (error.code === 'auth/email-already-in-use') {
        Toast.show({
          type: 'error',
          text1: 'Already Registered',
          text2: 'Email already exists',
        });
      } else {
        Toast.show({
          type: 'error',
          text1: 'Signup Failed',
          text2: error.message,
        });
      }
    }
  };

  const onGoogleButtonPress = async () => {
  if (isSigningIn) return;

  setIsSigningIn(true);

  try {
    await GoogleSignin.hasPlayServices({
      showPlayServicesUpdateDialog: true,
    });

    const userInfo = await GoogleSignin.signIn();
    const { idToken } = await GoogleSignin.getTokens();

    if (!idToken) throw new Error('No ID token returned from Google');

    const googleCredential = auth.GoogleAuthProvider.credential(idToken);
    const userCredential = await auth().signInWithCredential(googleCredential);
    const user = userCredential.user;

    // 🔹 Use Firebase user.displayName instead of userInfo.user.name
    await saveUserData(user, {
      name: user.displayName || userInfo.user.name || null,
      email: user.email,
      provider: 'google',
    });

    Toast.show({ type: 'success', text1: 'Google Sign-In Successful 🎉' });

    setTimeout(() => {
      navigation.replace('Home');
    }, 2000);
  } catch (error) {
    console.error('Google Sign-In Error:', error);
    Toast.show({
      type: 'error',
      text1: 'Google Sign-In Failed',
      text2: error.message || 'Try again later',
    });
  } finally {
    setIsSigningIn(false);
  }
};


  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={60}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.heading}>Register with</Text>
          <Image
            source={require('../../LoginSignup/assets/images/icon.png')}
            style={styles.logo}
          />
        </View>

        <Text style={styles.subtitle}>JOIN THE BEST TIFFIN SERVICE APP</Text>

        <View style={styles.phoneInputContainer}>
          <TouchableOpacity onPress={() => setShowModal(true)}>
            <Text style={styles.countryCode}>
              {selectedCountry.flag} {selectedCountry.code}
            </Text>
          </TouchableOpacity>
          <TextInput
            placeholder="Enter phone number"
            keyboardType="phone-pad"
            style={[styles.phoneInput, { flex: 1 }]}
            value={phone}
            onChangeText={setPhone}
            maxLength={selectedCountry.length}
            autoFocus={true}
          />
        </View>

        <View style={styles.emailInputContainer}>
          <TextInput
            placeholder="Enter email"
            keyboardType="email-address"
            style={styles.phoneInput}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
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
          <TouchableOpacity onPress={() => setShowPassword(prev => !prev)}>
            <Icon
              name={showPassword ? 'visibility-off' : 'visibility'}
              size={24}
              color="#666"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.continueButton} onPress={handleSignup}>
          <Text style={styles.buttonText}>SIGN UP</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#DB4437',
            padding: 12,
            borderRadius: 8,
            alignItems: 'center',
            marginTop: 20,
            width: '80%',
            alignSelf: 'center',
          }}
          onPress={onGoogleButtonPress}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            Sign up with Google
          </Text>
        </TouchableOpacity>

        <View style={{ marginTop: 20, alignItems: 'center' }}>
          <Text style={{ color: '#333' }}>
            Already have an account?{' '}
            <Text
              style={{ color: '#007BFF', fontWeight: 'bold' }}
              onPress={() => navigation.navigate('Login')}
            >
              Login
            </Text>
          </Text>
        </View>

        <Text style={styles.footerText}>
          BY SIGNING UP, YOU AGREE TO OUR{'\n'}TERMS OF SERVICE PRIVACY POLICY
          CONTENT POLICY
        </Text>

        <Modal visible={showModal} transparent animationType="slide">
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.5)',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            activeOpacity={1}
            onPress={() => setShowModal(false)}
          >
            <View
              style={{
                backgroundColor: '#fff',
                width: '80%',
                borderRadius: 10,
                padding: 20,
              }}
              onStartShouldSetResponder={() => true}
            >
              <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>
                Select Country
              </Text>
              <FlatList
                data={countries}
                keyExtractor={item => item.code}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() => {
                      setSelectedCountry(item);
                      setShowModal(false);
                      setPhone('');
                    }}
                    style={{ paddingVertical: 10 }}
                  >
                    <Text style={{ fontSize: 16 }}>
                      {item.flag} {item.name} ({item.code})
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          </TouchableOpacity>
        </Modal>

        <Toast position="center" />
      </View>
    </KeyboardAvoidingView>
  );
};

export default SignupScreen;
