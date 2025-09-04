import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import auth from '@react-native-firebase/auth';
import Toast from 'react-native-toast-message';

const VerifyEmailScreen = ({ navigation }) => {
  useEffect(() => {
    const interval = setInterval(async () => {
      const user = auth().currentUser;
      if (user) await user.reload();
    }, 30000); 
    return () => clearInterval(interval);
  }, []);

  const handleContinue = async () => {
  const user = auth().currentUser;

  if (!user) {
    Toast.show({
      type: 'error',
      text1: 'Session Expired',
      text2: 'Please log in again.',
    });
    navigation.replace('Login');
    return;
  }

  await user.reload(); // 💡 Refresh user session
  console.log('Email Verified Status:', user.emailVerified);

  if (user.emailVerified) {
    Toast.show({
      type: 'success',
      text1: 'Verified!',
      text2: 'Email successfully verified.',
    });
    navigation.replace('Home'); // ✅ Only navigate if verified
  } else {
    Toast.show({
      type: 'error',
      text1: 'Not Verified',
      text2: 'Please verify your email before continuing.',
    });
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify Your Email</Text>
      <Text style={styles.info}>
        A verification link has been sent to your email. Please check your inbox
        and click it.
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>

      <Toast position="bottom" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  info: { fontSize: 16, textAlign: 'center', marginBottom: 30, color: '#555' },
  button: {
    backgroundColor: '#FF6600',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});

export default VerifyEmailScreen;
