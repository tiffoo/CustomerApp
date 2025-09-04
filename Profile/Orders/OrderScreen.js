import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';
import RazorpayCheckout from 'react-native-razorpay';

const addToCart = async food => {
  let cart = await AsyncStorage.getItem('cart');
  cart = cart ? JSON.parse(cart) : [];
  cart.push({
    id: food.id,
    title: food.title,
    price: food.price, // ✅ must include this
    image: food.image, // ✅ optional if you want image
    rating: food.rating, // ✅ optional
    quantity: 1,
  });
  await AsyncStorage.setItem('cart', JSON.stringify(cart));
};

// 🔁 Helper to load local images
const getLocalImage = imageName => {
  switch (imageName) {
    case 'Chicken Curry':
      return require('../../LoginSignup/assets/images/chicken-curry.jpg');
    case 'Pizza':
      return require('../../LoginSignup/assets/images/pizza.jpg');
    case 'Rice Bowl':
      return require('../../LoginSignup/assets/images/rice-bowl.jpg');
    default:
      return null;
  }
};

// Card component for each cart item
const ItemCard = ({ item, removeFromCart }) => {
  return (
    <View style={styles.itemContainer}>
      {/* Image */}
      {getLocalImage(item.title) ? (
        <Image source={getLocalImage(item.title)} style={styles.image} />
      ) : item.image ? (
        <Image source={{ uri: item.image }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.noImage]}>
          <Text>No Image</Text>
        </View>
      )}

      {/* Details */}
      <View style={styles.details}>
        <Text style={styles.name}>{item.title}</Text>

        {/* Rating & Price Row */}
        <View style={styles.ratingPrice}>
          {item.rating && (
            <View style={styles.ratingBox}>
              <Entypo name="star" size={14} color="#fff" />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
          )}
          <Text style={styles.price}>
            ₹
            {item.price
              ? parseFloat(item.price.toString().replace(/[^0-9.]/g, ''))
              : '0'}
          </Text>
        </View>

        <Text style={styles.quantity}>Qty: {item.quantity || 1}</Text>

        {item.desc && <Text style={styles.desc}>{item.desc}</Text>}

        <TouchableOpacity
          onPress={() => removeFromCart(item.id)}
          style={styles.removeButton}
        >
          <Text style={styles.removeButtonText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const OrderScreen = () => {
  const [cart, setCart] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const loadCart = async () => {
      try {
        const cartItems = await AsyncStorage.getItem('cart');
        if (cartItems !== null) {
          setCart(JSON.parse(cartItems));
        }
      } catch (error) {
        console.error('Error loading cart:', error);
      }
    };

    loadCart();
  }, []);

  const removeFromCart = async id => {
    try {
      const updatedCart = cart.filter(item => item.id !== id);
      setCart(updatedCart);
      await AsyncStorage.setItem('cart', JSON.stringify(updatedCart));
    } catch (error) {
      console.error('Error removing item from cart:', error);
    }
  };

  const getTotalAmount = () => {
    return cart.reduce(
      (total, item) => total + Number(item.price || 0) * (item.quantity || 1),
      0,
    );
  };

  const handlePayment = () => {
    const options = {
      description: 'Order Payment',
      currency: 'INR',
      key: process.env.RAZORPAY_KEY_ID,
      amount: getTotalAmount() * 100, // in paise
      name: 'Tiffoo App',
      prefill: {
        email: 'test@example.com',
        contact: '9999999999',
        name: 'Customer',
      },
      theme: { color: '#F37254' },
    };

    RazorpayCheckout.open(options)
      .then(data => {
        Alert.alert(
          'Payment Success',
          `Payment ID: ${data.razorpay_payment_id}`,
        );
        setCart([]);
        AsyncStorage.removeItem('cart');
      })
      .catch(error => {
        Alert.alert('Payment Failed', error.description);
      });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={item => item.id?.toString() || Math.random().toString()}
        renderItem={({ item }) => (
          <ItemCard item={item} removeFromCart={removeFromCart} />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Your cart is empty</Text>
        }
      />

      {cart.length > 0 && (
        <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
          <Text style={styles.payButtonText}>
            Pay ₹
            {cart
              .reduce(
                (total, item) =>
                  total +
                  parseFloat(
                    item.price
                      ? item.price.toString().replace(/[^0-9.]/g, '')
                      : '0',
                  ) *
                    (item.quantity || 1),
                0,
              )
              .toFixed(2)}
          </Text>
        </TouchableOpacity>
      )}

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          onPress={() => navigation.replace('Home')}
          style={styles.navItem}
        >
          <FontAwesome5 name="home" size={22} color="#000" />
          <Text style={styles.navText}>HOME</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.replace('Menu')}
          style={styles.navItem}
        >
          <FontAwesome5 name="book-open" size={22} color="#000" />
          <Text style={styles.navText}>MENU</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="shopping-cart" size={24} color="#FF6600" />
          <Text style={[styles.navText, { color: '#FF6600' }]}>CART</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.replace('Profile')}
          style={styles.navItem}
        >
          <MaterialIcons name="person" size={24} color="#000" />
          <Text style={styles.navText}>PROFILE</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingBottom: 100 },
  itemContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    borderRadius: 10,
    backgroundColor: '#f2f2f2',
    overflow: 'hidden',
  },
  image: { width: 100, height: 100 },
  noImage: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ccc',
  },
  details: { flex: 1, padding: 10, justifyContent: 'center' },
  name: { fontSize: 18, fontWeight: 'bold' },
  ratingPrice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6600',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  ratingText: {
    color: '#fff',
    marginLeft: 4,
    fontWeight: '500',
    fontSize: 12,
  },
  price: { fontSize: 16, fontWeight: 'bold', color: '#FF6600' },
  quantity: { marginTop: 4, fontSize: 14, color: '#777' },
  desc: { fontSize: 13, color: '#555', marginTop: 4 },
  removeButton: {
    backgroundColor: '#ff4d4d',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 7,
    alignSelf: 'flex-end',
    marginTop: 10,
  },
  removeButtonText: { color: 'white', fontWeight: 'bold' },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 18,
    color: '#999',
  },
  payButton: {
    backgroundColor: '#F37254',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 10,
  },
  payButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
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
  navItem: { alignItems: 'center', flex: 1 },
  navText: { fontSize: 12, color: '#888', marginTop: 4, fontWeight: 'bold' },
});

export default OrderScreen;
