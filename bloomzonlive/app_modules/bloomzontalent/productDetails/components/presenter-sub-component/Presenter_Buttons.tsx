import React, { useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import globStyle from '../../../../../glob/style'
import { Colors } from '../../../../../constants/Colors'

interface props{
    buttons:{name:string,click:()=>void}[],
    activeIndex:number,
    setActive:(index:number)=>void,
    black?:boolean,
    clickCallback?:()=>void
}
const Presenter_Buttons:React.FC<props>= ({buttons,activeIndex,setActive,black,clickCallback}) => {


  return (
    <ScrollView style={[{maxWidth:"96%"},styles.container,black ? {backgroundColor:'rgba(105, 100, 100, 0.25)'}:{}]} horizontal>
   <View style={[globStyle.flexItem,globStyle.flexCenter,globStyle.flexGap5,{padding:4}]}>

{buttons.map((e,i)=><TouchableOpacity key={i+Date.now()} onPress={()=>{
    setActive(i)
e.click()
if(clickCallback)clickCallback()
}} style={[styles.button,{backgroundColor:i===activeIndex ? black ? "rgba(94, 93, 93, 0.55)":'white':black? "rgba(5, 6, 7, 0.92)":'rgba(242, 244, 245, 0.55)'}]} >
<Text style={{fontSize:11.5,color:black ? "rgb(148, 152, 153)":undefined}}>{e.name}</Text>
    </TouchableOpacity>)}
   </View>
   </ScrollView>
  )
}


const styles=StyleSheet.create({
    container:{
        width:"100%",
        padding:6,
        paddingVertical:5,
        // height:50,
        borderRadius:20,
        backgroundColor:Colors.lightGray,
        marginTop:10
    },
    button:{
        paddingVertical:3,
        paddingHorizontal:10,
        backgroundColor:Colors.white,
        borderRadius:20,
        
    }
})
export default Presenter_Buttons
