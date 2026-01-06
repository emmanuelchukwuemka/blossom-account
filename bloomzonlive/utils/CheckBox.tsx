import React from 'react'
import { Text, TouchableOpacity } from 'react-native'
import globStyle from '../glob/style'
import { FontAwesome } from '@expo/vector-icons'
import { Colors } from '../constants/Colors'

interface props{
    checked:boolean,
    title:React.ReactElement,
    onPress:()=>void
}
const CheckBox:React.FC<props> = ({checked,title,onPress}) => {
  return (
    <TouchableOpacity onPress={onPress} style={[
        globStyle.flexItem,
        globStyle.alignCenter,
        {
          gap:10
        }
      ]}>
        {checked ? 
          <FontAwesome name="check-square" size={24} color={Colors.yellow} />:<FontAwesome name="square-o" size={24} color="black" />}
      
      <Text style={{maxWidth:"90%"}}>
      {title}
      </Text>
        </TouchableOpacity>
  )
}

export default CheckBox
