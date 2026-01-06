import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import globStyle, { iconButtonStyle } from '../../../glob/style'
import { setBottomSheet } from '../../../redux/slices/blozomSearchSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Colors } from '../../../constants/Colors';
import { blozomRegistryState, setCurrentRegistryData } from '../../../redux/slices/giftRegistrySlice';
import { registry } from '../registery.interface';

const ChangeVisibility = () => {
    const dispatch=useDispatch();
    const {currentRegistryData}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);


    const setVisibility=(name:"public" | "shareable"| "private")=>{
        dispatch(setCurrentRegistryData({...(currentRegistryData as registry),listVisibility:name}))
    }
  return (
    <View>
<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,{width:"100%",padding:10}]}>
      <Text style={{fontWeight:"bold"}}>Change registry privacy</Text>

      <TouchableOpacity style={[globStyle.flexCenter,iconButtonStyle.closeButton,globStyle.flexItem]} onPress={()=>{
          dispatch(setBottomSheet(false))
        }}><Text style={iconButtonStyle.closeButtonText}>✕</Text>
        </TouchableOpacity>
</View>
<TouchableOpacity onPress={()=>setVisibility("private")} style={[styles.list,currentRegistryData?.listVisibility==="private" ? styles.active:{}]}>
    <Text>Private</Text>
</TouchableOpacity>
<TouchableOpacity  onPress={()=>setVisibility("shareable")}  style={[styles.list,currentRegistryData?.listVisibility==="shareable" ? styles.active:{}]}>
    <Text>Sharable</Text>
</TouchableOpacity>
<TouchableOpacity  onPress={()=>setVisibility("public")}  style={[styles.list,currentRegistryData?.listVisibility==="public" ? styles.active:{}]}>
    <Text>Public</Text>
</TouchableOpacity>
    </View>
  )
}


const styles=StyleSheet.create({
    active:{
backgroundColor:"rgba(192, 253, 255, 0.38)",
borderLeftColor:Colors.color,
borderLeftWidth:3
    },
    list:{
        padding:20
    }
})
export default ChangeVisibility
