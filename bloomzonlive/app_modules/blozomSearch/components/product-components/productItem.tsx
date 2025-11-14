import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, Animated, Easing } from 'react-native';
import { Colors } from '../../../../constants/Colors';
import globStyle from '../../../../glob/style';
import { Product } from '../../staticData/products.interface';
import { truncateString } from '../../../../logics/date';

// Sample Product Data Interface

const ProductItem = ({ product }: { product: Product }) => {
  const [scale] = useState(new Animated.Value(1)); // Default scale value is 1 (normal size)

const handleMouseEnter = () => {
    Animated.timing(scale, {
      toValue: 1.2, // Zoom in by 20%
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  };

  const handleMouseLeave = () => {
    Animated.timing(scale, {
      toValue: 1, // Reset scale to normal size
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  };
// console.info(product.images)
  return (
    <View style={[globStyle.borderRadius10, styles.container]}>
      <Animated.View
        style={[styles.imageWrapper, { transform: [{ scale }] }]}
        onTouchStart={handleMouseEnter} // Trigger zoom on hover
        onTouchEnd={handleMouseLeave} // Reset zoom when hover ends
      ><Image source={(product.images||"").split(',')[0] ? {uri:product.images.split(',')[0]}:require('../../assets/bottle1.jpeg')} style={styles.image} />
      </Animated.View>
      <View style={styles.infoContainer}>
        <Text style={styles.productName}>{product.title}</Text>
        <Text style={styles.productPrice}>${product.price}</Text>
        {/* <Text style={styles.productCategory}>{product.categoryId}</Text> */}
        <Text style={styles.productDescription}>{truncateString(product?.description||"",36,'..')}</Text>
        <Text style={styles.productDiscount}>Discount: {product.discount}%</Text>
      </View>
    </View>
  );
};

export const styles = StyleSheet.create({
  container: {
    marginTop:10,
    backgroundColor: Colors.white,
    marginVertical: 0,
    marginHorizontal: 5,
    padding: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 5,
    width:"46%"
  },
  imageWrapper: {
    width: '100%',
    height: 100,
    borderRadius: 10,
    overflow: 'hidden', // Make sure image is clipped to the rounded corners
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  infoContainer: {
    paddingTop: 10,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
  },
  productPrice: {
    fontSize: 16,
    color: Colors.green,
  },
  productCategory: {
    fontSize: 14,
    color: Colors.gray,
  },
  productDescription: {
    fontSize: 14,
    color: Colors.darkGray,
    marginTop: 5,
  },
  productDiscount: {
    fontSize: 14,
    color: Colors.red,
    marginTop: 5,
  },
});

export default ProductItem;
