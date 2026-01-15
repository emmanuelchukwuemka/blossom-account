import React from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import MyButton from '../../../../utils/button'
import Heading from 'util/custom/heading'


interface props{
    name:string,
    click:()=>void,
    image:any
}
export const FashionStyleItem:React.FC<props> = ({name,click,image}) => {
  return (
    <TouchableOpacity onPress={()=>click()} style={styles.container}>
        <Heading>{name}</Heading>
        <Image source={image || require("../../assets/dresssample.webp")} />
        <Text>{name}</Text>
        <MyButton label='Shop now'></MyButton>
    </TouchableOpacity>
  )
}
const styles=StyleSheet.create({
    container:{
        width:130,
        borderRadius:10,

    },
    image:{
        width:"100%",
        height:180
    }
})
