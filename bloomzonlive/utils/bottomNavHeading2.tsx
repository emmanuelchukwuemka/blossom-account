import React from 'react'
import { StyleSheet, Text, TextInput, TextStyle, TouchableOpacity, View } from 'react-native'
import { Colors } from '../constants/Colors'
import globStyle from '../glob/style'
import { useDispatch } from 'react-redux'
interface props{
    text?:string | React.ReactNode,
    onFilter?:(text:string)=>void,
    onClose?:()=>void
    textStyle?:TextStyle
}
const BottomNavHeading:React.FC<props> = ({text,onFilter,onClose,textStyle}) => {
  const dispatch = useDispatch();

  return (
    <View style={[globStyle.flexBetween,globStyle.flexGap10,globStyle.flexItem,globStyle.alignCenter]}>  
   {onFilter && <TextInput
          style={styles.input}
          placeholder="Filter Countries"
          
          onChangeText={onFilter} // Update filter state
        />}
  {text && <Text style={[{fontWeight:"700"},textStyle]}>{text}</Text>}
  <TouchableOpacity style={[globStyle.flexCenter,styles.closeButton,globStyle.flexItem]} onPress={()=>{
onClose && onClose();
}}><Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
  </View>
  )
}

export default BottomNavHeading




const styles=StyleSheet.create({
    closeButton: {
      backgroundColor: '#eee',
      width:40,
      height:40,
      borderRadius: 20,
      // position:"absolute",
      right:0,
      top:0
    },
    closeButtonText: {
      fontSize: 16,
      fontWeight: 'bold',
    },
    input: {
      borderColor: Colors.lightGray,
      borderBottomWidth: 1,
      padding: 10,
      borderRadius: 5,
      width: '85%',
    },
  })