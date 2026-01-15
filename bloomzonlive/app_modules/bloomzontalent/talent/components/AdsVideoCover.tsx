import React from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native'
import { Colors } from '../../../../constants/Colors'
import { AntDesign } from '@expo/vector-icons'
import globStyle from 'bloomzonlive/glob/style'
import { Text } from 'react-native'

interface props{
    children:any,
    onSkipAds:()=>void
}
const AdsVideoCover:React.FC<props> = ({children,onSkipAds}) => {
  return (
    <View style={style.container}>
{children}
<TouchableOpacity onPress={()=>onSkipAds()} style={[globStyle.alignCenter,globStyle.justifyCenter,globStyle.flexItem,style.skipButton]}><View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexGap5]}><Text style={{fontWeight:"bold",color:Colors.white}}>Skip </Text><AntDesign name="forward" color={"white"}/></View></TouchableOpacity>
    </View>
  )
}

const style=StyleSheet.create({
    container:{
        width:"100%",
        height:"100%",
        position:"relative"
    },
    skipButton:{
        borderRadius:20,
        backgroundColor:"rgba(1, 4, 8, 0.9)",
        right:0,
        padding:5,
        bottom:0,
        position:"absolute",
        paddingLeft:20,
        paddingRight:20,
      margin:10
    
    }
})
export default AdsVideoCover
