import React, { useEffect, useRef } from 'react'
import { Animated, Easing, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { width } from '../../../glob/style'
import { Colors } from '../../../constants/Colors'
import { giftCategoryProps } from '../registery.interface'
import { Category } from '../../blozomSearch/Hooks/useCategories'

const CategoryCard:React.FC<{data:giftCategoryProps|Category,categoryClick:(category:giftCategoryProps|Category)=>void,selected?:boolean}>= ({
data,
categoryClick,
selected
}) => {
    const {name,image}=data;
    const radius=10;
  return (
  <TouchableOpacity onPress={()=>{
    categoryClick(data);
  }} style={{
    borderRadius:radius,
    backgroundColor:selected? Colors.color:Colors.lighterGray ,
    width:"48%",
    marginTop:10
  }}>
<Image source={name.includes("Customized") ? require("../assets/customized.jpeg"): {uri:image}} style={{
    borderTopRightRadius:radius,
    borderTopLeftRadius:radius,
    width:"100%",
    height:(width/2)-30
}}/>
<Text style={{padding:10,textAlign:"center"}}>{name}</Text>
  </TouchableOpacity>
  )
}


const styles=StyleSheet.create({

})














export const CategoryCardSkeleton = () => {
    const shimmerAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      const shimmerLoop = Animated.loop(
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.linear,
          useNativeDriver: false,
        })
      );
      shimmerLoop.start();
  
      return () => shimmerLoop.stop();
    }, []);
  
    const shimmerBackground = shimmerAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [Colors.lightGray, Colors.white],
    });
  
    return (
      <View style={styles_.card}>
        <Animated.View style={[styles_.imagePlaceholder, { backgroundColor: shimmerBackground }]} />
        <Animated.View style={[styles_.textPlaceholder, { backgroundColor: shimmerBackground }]} />
      </View>
    );
};

const styles_ = StyleSheet.create({
  card: {
    width: "48%", // Adjust for two columns with spacing
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 0,
    paddingBottom:10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    elevation: 3, // Shadow effect
  },
  imagePlaceholder: {
    width: "100%",
    height: (width/2),
    borderRadius: 8,
    backgroundColor: Colors.lightGray,
  },
  textPlaceholder: {
    marginTop: 8,
    width: "60%",
    height: 12,
    backgroundColor: Colors.lightGray,
    borderRadius: 5,
  },
});











export default CategoryCard