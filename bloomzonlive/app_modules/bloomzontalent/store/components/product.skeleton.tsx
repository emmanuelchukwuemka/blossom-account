import React, { useCallback, useEffect, useState } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Colors } from '../../../../constants/Colors';
import globStyle, { shopBlockRadius, shopRoundedRadius } from '../../../../glob/style';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';

const ProductVItemSkeleton = () => {
  const [productStyle,setProductStyle]=useState<'rounded' | 'block'>("block")
  useFocusEffect(
    useCallback(() => {
      const get=async()=> {
        const style=  await AsyncStorage.getItem("storeStyleType")
          setProductStyle((style||"block") as 'block');
         }
         get();
    }, [])
  );
  return (
    <View
      style={[
        globStyle.borderRadius10,
        styles.container,
        { maxWidth: 200, maxHeight: 'auto', position: 'relative', height: 300 },
      ]}
    >
      {/* Image Skeleton */}
      <Animated.View style={[styles.imageWrapper, styles.skeletonBackground,{
       borderRadius: productStyle==='rounded' ? shopRoundedRadius:shopBlockRadius
      }]} />

      <View style={styles.infoContainer}>
        {/* Title Skeleton */}
        <View style={[styles.skeletonText, styles.productNameSkeleton]} />

        {/* Rating and Reviews Skeleton */}
        <View style={[globStyle.flexItem, globStyle.flexGap5, { flexWrap: 'wrap', marginTop: 10 }]}>
          <View style={[styles.skeletonText, styles.ratingSkeleton]} />
          <View style={[styles.skeletonText, styles.reviewsSkeleton]} />
        </View>

        {/* Price Skeleton */}
        <View style={[styles.skeletonText, styles.priceSkeleton]} />
      </View>

      {/* Button Skeleton */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          padding: 6,
                 borderRadius: productStyle=='rounded' ? shopRoundedRadius:shopBlockRadius
          
        }}
      >
        <View style={[styles.skeletonButton]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.lightGray,
  },
  imageWrapper: {
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor:Colors.lightGray
  },
  skeletonBackground: {
    backgroundColor: Colors.white,
    width: '100%',
    height: '45%',
    borderRadius: 10,
  },
  infoContainer: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  skeletonText: {
    backgroundColor: Colors.lightGray,
    borderRadius: 5,
  },
  productNameSkeleton: {
    height: 20,
    width: '80%',
    marginBottom: 10,
  },
  ratingSkeleton: {
    height: 15,
    width: '30%',
  },
  reviewsSkeleton: {
    height: 15,
    width: '50%',
  },
  priceSkeleton: {
    height: 20,
    width: '40%',
    marginTop: 15,
    backgroundColor: Colors.lightGray
  },
  skeletonButton: {
    backgroundColor: Colors.lightGray,
    height: 40,
    width: '100%',
    borderRadius: 6,
  },
});

export default ProductVItemSkeleton;
