import { db } from '../LoginSignup/config';
import Toast from 'react-native-toast-message';

export const createUser = async (uid, userData) => {
  try {
    await db.collection('users').doc(uid).set({
      ...userData,
      createdAt: db.FieldValue.serverTimestamp(),
    });
    Toast.show({
      type: 'success',
      text1: 'User Data Saved',
      text2: 'Your information has been stored successfully.',
    });
  } catch (error) {
    console.error('Error creating user data:', error);
    Toast.show({
      type: 'error',
      text1: 'Error',
      text2: 'Failed to save user data: ' + error.message,
    });
    throw error;
  }
};

// Read: Fetch user data from Firestore
export const readUser = async (uid) => {
  try {
    const userDoc = await db.collection('users').doc(uid).get();
    if (userDoc.exists) {
      return userDoc.data();
    } else {
      Toast.show({
        type: 'error',
        text1: 'User Not Found',
        text2: 'No user data found in the database.',
      });
      return null;
    }
  } catch (error) {
    console.error('Error fetching user data:', error);
    Toast.show({
      type: 'error',
      text1: 'Error',
      text2: 'Failed to fetch user data: ' + error.message,
    });
    throw error;
  }
};

// Update: Update user data in Firestore
export const updateUser = async (uid, updatedData) => {
  try {
    await db.collection('users').doc(uid).update(updatedData);
    Toast.show({
      type: 'success',
      text1: 'User Data Updated',
      text2: 'Your information has been updated successfully.',
    });
  } catch (error) {
    console.error('Error updating user data:', error);
    Toast.show({
      type: 'error',
      text1: 'Error',
      text2: 'Failed to update user data: ' + error.message,
    });
    throw error;
  }
};

// Delete: Delete user data from Firestore
export const deleteUser = async (uid) => {
  try {
    await db.collection('users').doc(uid).delete();
    Toast.show({
      type: 'success',
      text1: 'User Data Deleted',
      text2: 'Your information has been removed from the database.',
    });
  } catch (error) {
    console.error('Error deleting user data:', error);
    Toast.show({
      type: 'error',
      text1: 'Error',
      text2: 'Failed to delete user data: ' + error.message,
    });
    throw error;
  }
};