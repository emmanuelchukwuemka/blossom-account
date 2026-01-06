import React, { useCallback, useEffect, useState } from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Colors } from '../../../../constants/Colors'
import { width } from '../../../../glob/style'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useFocusEffect } from 'expo-router'


interface props{
    name:string,
    click:()=>void,
    image:any
}
export const FashionStyleItem:React.FC<props> = ({name,click,image}) => {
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
    <TouchableOpacity onPress={()=>click()} style={styles.container}>
        <Image source={image  ? {uri:image}:require("../../assets/dresssample.webp")} style={[styles.image,{borderRadius:productStyle==='rounded'? 30:6}]} />
        <Text style={{textAlign:"center",fontSize:14,color:Colors.gray}}>{name}</Text>
    </TouchableOpacity>
  )
}
const styles=StyleSheet.create({
    container:{
        width:width/3,
        maxHeight:width/2,
        borderRadius:10,

    },
    image:{
        width:"100%",
        height:"90%",
        objectFit:"cover",
        backgroundColor:Colors.lighterGray,
        
    }
})
