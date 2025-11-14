import React from 'react'
import { Image, Text, View } from 'react-native'
import { LoveNotes } from '../brands.interface'
import { Colors } from '../../../../../constants/Colors'
import globStyle from '../../../../../glob/style'
interface props{
    data:LoveNotes
}
const CardLoveNotes:React.FC<props> = ({data}) => {
  return (
   <View style={[{width:"100%",marginTop:20},globStyle.flexItem,globStyle.alignCenter,globStyle.flexAround,globStyle.flexGap10]}>
      <Image  width={50} source={{uri:data.image}} height={50} style={{borderRadius:25,backgroundColor:Colors.lightGray}} />
    <View style={{width:"65%"}}>
<Text style={{fontWeight:"bold"}}>{data.personName}</Text>
<Text style={{}}>{data.personMessage}</Text>
    </View>


    <Image width={50} source={{uri:data.productImage}} height={50} style={{borderRadius:10,backgroundColor:Colors.lightGray}} />


   </View>
  )
}

export default CardLoveNotes
