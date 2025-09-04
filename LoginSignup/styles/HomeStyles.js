import React from 'react';
import { View, Image, Dimensions, StyleSheet } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';

const { width, height } = Dimensions.get('window');

// 🎨 Styles
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  banner: {
    backgroundColor: '#FF9900',
    borderRadius: 10,
    margin: 16,
    alignItems: 'center',
    paddingVertical: 32,
  },
  bannerText: {
    color: 'black',
    fontSize: 30,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  bannerTitle: {
    color: '#6B3F00',
    fontSize: 40,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: 8,
  },
  recommendContainer: {
    backgroundColor: '#FDECEC',
    borderRadius: 16,
    margin: 16,
    padding: 12,
  },
  recommendTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6B3F00',
    marginBottom: 12,
  },
card: {
  width: width - 32,           
  height: height * 0.3,        
  borderRadius: 12,
  overflow: 'hidden',
  marginBottom: 16,
  elevation: 4,
  backgroundColor: '#fff',
  alignSelf: 'center',
  position: 'relative',
},

cardImage: {
  width: width - 32,          
  height: height * 0.3,       
  resizeMode: 'cover',        
},

arrowButtonLeft: {
  position: 'absolute',
  top: '50%',
  left: 10,
  transform: [{ translateY: -12 }],
  zIndex: 2,
  backgroundColor: '#fff',
  borderRadius: 20,
  padding: 6,
  elevation: 3,
},

arrowButtonRight: {
  position: 'absolute',
  top: '50%',
  right: 10,
  transform: [{ translateY: -12 }],
  zIndex: 2,
  backgroundColor: '#fff',
  borderRadius: 20,
  padding: 6,
  elevation: 3,
},


  imageOverlayIcons: {
    position: 'absolute',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconCircle: {
    backgroundColor: '#fff',
    borderRadius: 20,
    elevation: 4,
  },
  rating: {
    fontSize: 12,
    color: '#FFA500',
    fontWeight: 'bold',
    marginRight: 2,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  cardPrice: {
    color: '#FF6600',
    fontWeight: 'bold',
    fontSize: 14,
    marginTop: 4,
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
    flex: 1,
  },
  navText: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
    fontWeight: 'bold',
  },
});
