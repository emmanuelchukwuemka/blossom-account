import React, { useCallback, useState } from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { productColors } from '../interface'
import { Colors } from '../../../../constants/Colors'
import { formatToNaira } from '../../../../logics/lib'
import { formatToDollars } from '../../../../logics/format'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { shopRoundedRadius } from '../../../../glob/style'
import { useFocusEffect } from 'expo-router'
export const selectColor="rgb(250, 240, 203)"
interface props{
colorProduct:productColors,
selected?:boolean
click:()=>void

}

const ColorProduct:React.FC<props> = ({
colorProduct,
selected,
click
}) => {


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
    <TouchableOpacity onPress={click} style={[styles.container,selected?{backgroundColor:"rgb(250, 240, 203)",
  borderColor:Colors.yellow,
    }:{},{
borderRadius:productStyle=='rounded' ? shopRoundedRadius:4
    }]}>
<Image style={{width:"100%",height:"50%"}} source={{uri:colorProduct.imageUrl}}/>
<View>
  <Text style={{fontWeight:"500",padding:6}}>{colorProduct.colorName}</Text>
  <Text style={{fontWeight:"500",paddingHorizontal:6}}>{formatToDollars(colorProduct.price)}</Text>
  <Text style={{fontWeight:"500",padding:6,color:Colors.green}}>{colorProduct.inStock==="YES"  ? "InStock":<><Text style={{color:Colors.red}} >Out of Stock</Text> <Text style={{textDecorationLine:"underline",color:Colors.gray}}>Find similar</Text></>}</Text>
</View>
    </TouchableOpacity>
  )
}

const styles=StyleSheet.create({
  container:{
  width:100,
  height:200,
  borderRadius:20,
  overflow:"hidden",
  borderColor:Colors.gray,
  borderWidth:1
  }
})
export default ColorProduct