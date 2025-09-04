import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Button, StyleSheet, Alert } from 'react-native';
import auth from '@react-native-firebase/auth';

const OtpScreen = ({ route, navigation }) => {
  const [code, setCode] = useState('');
  const [confirm, setConfirm] = useState(route.params?.confirm || null);
  const phoneNumber = route.params?.phoneNumber;

  useEffect(() => {
    let isMounted = true;

    const sendOtp = async () => {
      if (!phoneNumber || !phoneNumber.startsWith('+')) {
        Alert.alert('Error', 'Invalid phone number format');
        if (navigation) navigation.goBack();
        return;
      }

      if (!confirm) {
        try {
          const confirmation = await auth().signInWithPhoneNumber(phoneNumber);
          if (isMounted) setConfirm(confirmation);
        } catch (error) {
          console.error('OTP resend failed:', error.message);
          if (isMounted) Alert.alert('Error', 'Failed to resend OTP');
        }
      }
    };

    if (phoneNumber && !confirm) sendOtp();

    return () => {
      isMounted = false;
      if (confirm && typeof confirm.cancel === 'function') confirm.cancel();
    };
  },[phoneNumber, confirm, navigation]);

  const confirmCode = async () => {
    if (!code || code.length !== 6) {
      Alert.alert('Invalid Input', 'Please enter a 6-digit OTP.');
      return;
    }

    if (!confirm) {
      Alert.alert('Error', 'OTP verification not initialized.');
      return;
    }

    try {
      await confirm.confirm(code);
      Alert.alert('Success', 'Phone number verified!');
      if (navigation) navigation.replace('Home');
    } catch (error) {
      console.error('Invalid code:', error.message);
      Alert.alert('Invalid Code', 'The OTP you entered is incorrect.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.heading}>Verify Your Number</Text>
        <Text style={styles.subtitle}>
          Enter OTP sent to {phoneNumber || 'your phone'}
        </Text>
      </View>

      {/* OTP Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={code}
          onChangeText={setCode}
          keyboardType="number-pad"
          placeholder="Enter 6-digit OTP"
          maxLength={6}
          autoFocus={true}
        />
      </View>

      {/* Confirm Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, !code && styles.buttonDisabled]}
          onPress={confirmCode}
          disabled={!code}
        >
          <Text style={styles.buttonText}>Confirm OTP</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff', // White background like LoginScreen
    justifyContent: 'center',
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333', // Dark text for readability
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666', // Subtle gray text
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 15, 
    fontSize: 18,
    textAlign: 'center', 
    backgroundColor: '#f9f9f9', 
  },
  buttonContainer: {
    marginTop: 20,
  },
  button: {
    backgroundColor: '#FF7622', // Tiffoo orange
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
});