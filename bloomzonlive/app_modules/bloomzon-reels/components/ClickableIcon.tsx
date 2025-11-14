import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '../../../constants/Colors'
import globStyle from '../../../glob/style'


interface props{
    onPress:()=>void,
    value:string,
    icon:React.ReactElement
}
const ClickableIcon:React.FC<props>= ({onPress,value,icon}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.iconContainer}>
      {icon}
<View style={[
{
  display:'flex',
  justifyContent:'center',
  alignItems:'center'
},
  globStyle.flexCenter
]}>

      {value.split(" ").map((word,index)=>(<Text key={index} style={{color:'white',
      fontWeight:"800",
      fontSize:12,
      textAlign:'center',
        
      }}>{word}</Text>))}
</View>

    </TouchableOpacity>
  )
}

const styles=StyleSheet.create({
iconContainer:{
// width:50,
// height:50,
borderRadius:25,
justifyContent:'center',
alignItems:'center',
display:'flex',
}
})
export default ClickableIcon