import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const LoginSuccessModal = ({ visible, onContinue }) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
  >
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0,0,0,0.5)',
    }}>
      <View style={{
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 30,
        alignItems: 'center',
        width: 300,
      }}>
        <Text style={{ fontSize: 55 }}>✅</Text>
        <Text style={{ fontSize: 22, fontWeight: 'bold', marginTop: 20, marginBottom: 10 }}>
          Login Successful
        </Text>
        <TouchableOpacity
          onPress={onContinue}
          style={{
            marginTop: 20,
            backgroundColor: '#FF6600',
            borderRadius: 25,
            paddingVertical: 12,
            paddingHorizontal: 40,
          }}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
);

export default LoginSuccessModal;
