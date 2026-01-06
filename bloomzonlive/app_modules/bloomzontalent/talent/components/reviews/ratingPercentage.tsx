import React from 'react'
import { Text, View } from 'react-native'
import { Colors } from '../../../../../constants/Colors'


interface props{
    width:string| number
}
const RatingPercentage:React.FC<props> = ({width}) => {
  return (
    <View style={{width:'70%',height:8,backgroundColor:Colors.yellowLight,padding:0,margin:0,borderRadius:30,overflow:"hidden"}}>
  <View style={{backgroundColor:"#F67F00",width:width as "0%"}}>
    <Text></Text>
</View>
    </View>
  )
}

export default RatingPercentage
