import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { db1 } from '../../LoginSignup/config'; 

import { collection, onSnapshot } from 'firebase/firestore';

const MenuScreen = () => {
  const navigation = useNavigation();
  const [menuItems, setMenuItems] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  // 📌 Fetch Menu Items from db1 (Admin Firestore)
  useEffect(() => {
    const unsub = onSnapshot(collection(db1, 'menu'), (snapshot) => {
      const items = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMenuItems(items);
    });

    return () => unsub();
  }, []);

  // 📌 Load Cart Items from AsyncStorage
  useEffect(() => {
    const loadCart = async () => {
      const savedCart = await AsyncStorage.getItem('cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    };
    loadCart();
  }, []);

  // 📌 Add Item to Cart
  const handleAdd = async (item) => {
    const existing = cartItems.find((i) => i.id === item.id);
    let updatedCart;

    if (existing) {
      updatedCart = cartItems.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      );
    } else {
      updatedCart = [...cartItems, { ...item, quantity: 1 }];
    }

    setCartItems(updatedCart);
    await AsyncStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const goToCart = () => {
    navigation.navigate('Order');
  };

  // 📌 Render Each Item
  const renderItem = ({ item }) => {
    const cartItem = cartItems.find((i) => i.id === item.id);
    return (
      <View style={styles.card}>
        {/* 🔥 Images uploaded by admin should have a URL */}
        <Image source={{ uri: item.image }} style={styles.image} />

        <View style={styles.ratingPrice}>
  <View style={styles.ratingBox}>
    <Entypo name="star" size={14} color="#fff" />
    <Text style={{ color: '#fff', marginLeft: 4 }}>{item.rating} 4.4</Text>
  </View>
  <Text style={styles.price}>Just At {item.price}</Text>
</View>


        <View style={styles.addRow}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => handleAdd(item)}
          >
            <Text style={styles.addText}>ADD</Text>
            <Text style={styles.plus}>+</Text>
          </TouchableOpacity>
          {cartItem && (
            <Text style={styles.quantity}>Qty: {cartItem.quantity}</Text>
          )}
          <Text style={styles.customisable}>Customisable</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 12, paddingBottom: 100 }}
      />

      {/* Floating Go To Cart Button */}
      {cartItems.length > 0 && (
        <TouchableOpacity style={styles.fab} onPress={goToCart}>
          <Text style={styles.fabText}>Go to Cart ({cartItems.length})</Text>
        </TouchableOpacity>
      )}

      {/* Bottom Navigation */}
            <View style={styles.bottomNav}>
              <TouchableOpacity
                style={styles.navItem}
                onPress={() => navigation.replace('Home')}
              >
                <FontAwesome5 name="home" size={24} color="#000" />
                <Text style={styles.navText}>HOME</Text>
              </TouchableOpacity>
      
              <TouchableOpacity
                style={styles.navItem}
                onPress={() => navigation.replace('Menu')}
              >
                <FontAwesome5 name="book-open" size={24}  color="#FF6600" />
                <Text style={[styles.navText, { color: '#FF6600' }]}>MENU</Text>
              </TouchableOpacity>
      
              <TouchableOpacity
                style={styles.navItem}
                onPress={() => navigation.replace('Order')}
              >
                <MaterialIcons name="shopping-cart" size={24} color="#000" />
                <Text style={styles.navText}>CART</Text>
              </TouchableOpacity>
      
              <TouchableOpacity
                style={styles.navItem}
                onPress={() => navigation.replace('Profile')}
              >
                <MaterialIcons name="person" size={24} color="#000" />
                <Text style={styles.navText}>PROFILE</Text>
              </TouchableOpacity>
            </View>
          </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    marginBottom: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    flexDirection: 'column',
  },
  image: {
    width: '100%',
    height: 160,
    borderRadius: 10,
    marginBottom: 12,
    backgroundColor: '#eee',
  },
  info: {
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
  },
  ratingPrice: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    justifyContent: 'space-between',
  },
  ratingBox: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: 'green',
  borderRadius: 8,
  paddingHorizontal: 6,
  paddingVertical: 2,
  marginRight: 10,   
},
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6600',
  },
  desc: {
    fontSize: 14,
    color: '#555',
    marginBottom: 6,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6600',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  addText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginRight: 6,
  },
  plus: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  quantity: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
    marginRight: 10,
  },
  customisable: {
    fontSize: 12,
    color: '#FF6600',
    fontStyle: 'italic',
  },
fab: {
  position: 'absolute',
  bottom: 120, 
  alignSelf: 'center', 
  backgroundColor: '#FF6600',
  borderRadius: 30,
  paddingHorizontal: 20, 
  paddingVertical: 12,
  elevation: 5,
  zIndex: 10,
},


  fabText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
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
    paddingBottom: 45, 
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    fontSize: 12,
    color: '#000',
    marginTop: 2,
    fontWeight: 'bold',
  },
});

export default MenuScreen;
