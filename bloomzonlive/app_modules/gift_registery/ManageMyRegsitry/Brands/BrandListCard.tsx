import React, { useState, useEffect } from 'react';
import { View, Text, Image, FlatList, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { Brand } from './brands.interface'; // Ensure this interface is correct
import { Colors } from '../../../../constants/Colors';
import globStyle from '../../../../glob/style';
import { useDispatch, useSelector } from 'react-redux';
import { blozomRegistryState, setBrandShoppingFilter, setCurrentShoppingBrand } from '../../../../redux/slices/giftRegistrySlice';
import { router } from 'expo-router';
interface Props {
  brand: Brand | any;
  loading:boolean
}

const BrandListCard: React.FC<Props> = ({ brand,loading }) => {
const dispatch=useDispatch()
const {brandShoppingFilter}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
  return (
    <TouchableOpacity style={styles.card} onPress={()=>{
      if(brand && !loading){
        // navigation.navigate("BrandDetails" as never);
        dispatch(setCurrentShoppingBrand(brand));
        dispatch(setBrandShoppingFilter({...brandShoppingFilter,brand:brand.name}));
        router.push("/registry-screens/brand-details" as never); 
      }
      else{
        console.log("brand not ready..")
      }
    }}>
       
      {loading ?(
        // Skeleton loader when loading
        <Animated.View style={[{ opacity: loading ? 0.5 : 1 }]}>
          <Animated.View style={styles.skeletonImage} />
       <View style={[globStyle.flexItem,globStyle.flexCenter,{padding:10}]}><Animated.View style={styles.skeletonText} />
       </View>
        </Animated.View>
      ) : (
        // Content when data is ready
        <>
          <Image source={{ uri:`https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg` }} style={styles.brandImage} />
          <Text style={styles.brandName}>{brand.name}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

// Styles for BrandListCard component
const styles = StyleSheet.create({
  card: {
    marginBottom: 5,
    padding: 10,
    borderWidth: 1,
    width:"48%",
    borderColor: Colors.lighterGray,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  brandImage: {
    // width: 50,
    height: 100,
    borderRadius: 5,
    backgroundColor:Colors.lighterGray,
    
    marginRight: 10,
    objectFit:"contain",
    width:"100%"
  },
  brandName: {
    fontSize: 14,
    textAlign:'center',
    padding:10,
    fontWeight: 'bold',
  },
  
  skeletonImage: {

    marginRight: 10,
    height: 100,
    borderRadius: 5,
    backgroundColor:Colors.lighterGray,
    objectFit:"contain",
    width:"100%"
  },
  skeletonText: {
    width: 100,
    height: 10,
    backgroundColor: '#ddd',
    borderRadius:10
  },
});

export default BrandListCard;
