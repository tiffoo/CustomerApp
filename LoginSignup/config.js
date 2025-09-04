import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Configuration for the first Firebase project (tiffofood-admin) WEB
const firebaseConfig1 = {
  apiKey: "AIzaSyD9moGcIG2nHYqfMk6P1ML_lKuaIBLW6QM",
  authDomain: "tiffofood-admin.firebaseapp.com",
  projectId: "tiffofood-admin",
  storageBucket: "tiffofood-admin.firebasestorage.app",
  messagingSenderId: "507277021288",
  appId: "1:507277021288:web:3e4caf8dd62a6a0983ebdd",
  measurementId: "G-WBKWMLJRFL"
};

// Configuration for the second Firebase project (tiffoo-9130b) CUSTOMER APP
const firebaseConfig2 = {
  apiKey: "AIzaSyAZBhwVlhaDUGcaegzJzL8NMU6zOS8xVYo",
  authDomain: "tiffoo-9130b.firebaseapp.com",
  projectId: "tiffoo-9130b",
  storageBucket: "tiffoo-9130b.firebasestorage.app",
  messagingSenderId: "372025065671",
  appId: "1:372025065671:web:4cbc6387ceb6ebce0d3ee2"
};

// Initialize first Firebase app
const app1 = initializeApp(firebaseConfig1, 'tiffofood-admin');

// Initialize second Firebase app
const app2 = initializeApp(firebaseConfig2, 'tiffoo-9130b');

// Export Auth and Firestore instances for each app
export const auth1 = getAuth(app1);
export const db1 = getFirestore(app1);
export const auth2 = getAuth(app2);
export const db2 = getFirestore(app2);