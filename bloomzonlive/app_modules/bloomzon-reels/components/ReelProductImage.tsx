import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
interface props{
    src:string,
    onPress:()=>void
}
const ReelProductImage:React.FC<props> = ({src,onPress}) => {
  return (
    <TouchableOpacity onPress={onPress}>
   <Image style={style.image}  source={{uri:src}}/>
   </TouchableOpacity>
  )
}

const style=StyleSheet.create({
    image:{
        width:60,
        height:60,
        borderRadius:5,
        backgroundColor:"#f1f0f07d"
    }
})
export default ReelProductImage