import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import {
  Dimensions,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { styles } from "../../LoginSignup/styles/HomeStyles";
const { width, height } = Dimensions.get('window');

// ICONS
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const recommended = [
  { id: '1', title: 'Rice Bowl', price: 100, image: require('../../LoginSignup/assets/images/rice-bowl.jpg') },
  { id: '2', title: 'Pizza', price: 100, image: require('../../LoginSignup/assets/images/pizza.jpg') },
  { id: '3', title: 'Chicken Curry', price: 100, image: require('../../LoginSignup/assets/images/chicken-curry.jpg') },
  { id: '4', title: 'Spring Rolls', price: 100, image: require('../../LoginSignup/assets/images/spring-rolls.jpg') },
];

const CARD_HORIZONTAL_PADDING = 32;
const CARD_WIDTH = width - CARD_HORIZONTAL_PADDING;
const CARD_HEIGHT = height * 0.4;

const HomeScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const item = recommended[currentIndex];
  const navigation = useNavigation();

  const handleNext = () => {
    if (currentIndex < recommended.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <View style={styles.container}>
      {/* Welcome Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>WELCOME TO</Text>
        <Image source={require('../../LoginSignup/assets/images/icon.png')} style={styles.logo} />
      </View>

      {/* Recommendation Card */}
      <View style={styles.recommendContainer}>
        <Text style={styles.recommendTitle}>Recommend</Text>

        <View
          style={[
            styles.card,
            {
              width: CARD_WIDTH,
              height: CARD_HEIGHT,
              alignSelf: 'center',
              position: 'relative',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
            },
          ]}
        >
          {/* Left Arrow */}
          {currentIndex > 0 && (
            <TouchableOpacity
              onPress={handlePrev}
              style={styles.arrowButtonLeft}
            >
              <Icon name="arrow-back-ios" size={32} color="#000" />
            </TouchableOpacity>
          )}

          {/* Card Content with Navigation */}
          <TouchableOpacity
            onPress={() => navigation.navigate('Menu', { scrollToItemId: item.id })}
            style={{ flex: 1, height: '100%' }}
          >
            <Image
              source={item.image}
              style={{
                width: '100%',
                height: '75%',
              }}
              resizeMode="cover"
            />
            <View
              style={[
                styles.cardInfo,
                { flex: 1, justifyContent: 'center', alignItems: 'center' },
              ]}
            >
              <Text style={[styles.cardTitle, { fontSize: 24 }]}>
                {item.title}
              </Text>
              <Text style={[styles.cardPrice, { fontSize: 20, marginTop: 4 }]}>
                ₹{item.price.toFixed()}
              </Text>
            </View>
          </TouchableOpacity>

          {/* Right Arrow */}
          {currentIndex < recommended.length - 1 && (
            <TouchableOpacity
              onPress={handleNext}
              style={styles.arrowButtonRight}
            >
              <Icon name="arrow-forward-ios" size={32} color="#000" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.replace('Home')}
        >
          <FontAwesome5 name="home" size={24} color="#FF6600" />
          <Text style={[styles.navText, { color: '#FF6600' }]}>HOME</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.replace('Menu')}
        >
          <FontAwesome5 name="book-open" size={24} color="#000" />
          <Text style={styles.navText}>MENU</Text>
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

export default HomeScreen;
