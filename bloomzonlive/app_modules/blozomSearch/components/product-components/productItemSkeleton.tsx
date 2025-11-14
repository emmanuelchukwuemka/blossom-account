import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../../../../constants/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { shopBlockRadius, shopRoundedRadius } from '../../../../glob/style';

const ProductItemSkeleton = () => {

  const [productStyle,setProductStyle]=useState<'rounded' | 'block'>("block")
  useEffect(()=>{
   const get=async()=> {
  const style=  await AsyncStorage.getItem("storeStyleType")
    setProductStyle((style||"block") as 'block');
   }
   get();
  },[])
  return (
    <View style={styles.container}>
      {/* Skeleton for Image */}
      <View style={[styles.imageSkeleton,{
        borderRadius:productStyle=='rounded' ? shopRoundedRadius:undefined
      }]} />

      {/* Skeleton for Product Info */}
      <View style={styles.infoContainer}>
        <View style={styles.lineSkeleton} />
        <View style={[styles.lineSkeleton, { width: '60%' }]} />
        <View style={[styles.lineSkeleton, { width: '80%', marginTop: 10 }]} />
        <View style={[styles.lineSkeleton, { width: '50%', marginTop: 10 }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    marginVertical: 10,
    marginHorizontal: 5,
    padding: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    width: '46%',
    marginTop:5
  },
  imageSkeleton: {
    width: '100%',
    height: 100,
    backgroundColor: Colors.lightGray,
    borderRadius: 10,
  },
  infoContainer: {
    paddingTop: 10,
  },
  lineSkeleton: {
    height: 20,
    backgroundColor:Colors.lightGray,
    borderRadius: 5,
    marginBottom: 5,
    width: '100%',
  },
});

export default ProductItemSkeleton;
