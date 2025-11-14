import React, { useEffect, useState } from 'react'
import { Image, ScrollView, Text, TouchableHighlight, View } from 'react-native'
import globStyle from '../../../glob/style';
import { BR } from '../../../utils/height';
import { AntDesign } from '@expo/vector-icons';
import { Colors } from '../../../constants/Colors';
import { Chip } from 'react-native-elements';
import { blozomRegistryState } from '../../../redux/slices/giftRegistrySlice';
import { useSelector } from 'react-redux';
import { router } from 'expo-router';
const RegistryTags = () => {
    const {shoppingUserType,currentRegistryData}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)



    if(currentRegistryData?.tags && currentRegistryData?.tags.length > 0){
        return (<ScrollView horizontal>
            <View
            
            style={[globStyle.flexItem,{gap:5}]}
            >

{currentRegistryData?.tags.map((e,i)=>{
    return <Chip
    title={e}
    key={i}
    disabled
/>
})}

{shoppingUserType=="me" && <Chip  icon={{
    name: "edit",
    type: "font-awesome",
    size: 20,
    color: 'white',
    }} title={"Edit Tags"} onPress={()=>{
    // console.log("edit t")
// navigation.navigate("CreateGiftTag" as never)
router.push("/registry-screens/create-gift-tag" as never);
}}/>}
</View>
        </ScrollView>)
    }
  if(shoppingUserType!="me")return <></>
    return (
    <View style={[
        globStyle.flexItem,
        globStyle.flexBetween,
        globStyle.flexGap10,
        {
            padding:10
        }
    ]}>
{/* <Image source={{uri:""}} style={{width:"30%",height:50}}/> */}
<View style={[globStyle.alignCenter,globStyle.flexItem,globStyle.flexCenter,{
    backgroundColor:Colors.lightGray,
    justifyContent:"center",
    width:"28%",
    borderRadius:3
}]}>
<AntDesign name="tags" size={50}/>
</View>

<View style={{width:"70%"}}>
<Text style={{fontWeight:"bold",fontSize:16}}>
    Gift Tags
</Text>
<Text>
    Make  it easy for guests to find a gift group items on your list howrever you choose - by family member, room, color etc.
   <BR/> <TouchableHighlight onPress={()=>{
// navigation.navigate("CreateGiftTag" as never)
router.push("/registry-screens/create-gift-tag" as never);
    }} underlayColor={Colors.lighterGray}>
        <Text style={{fontWeight:"bold",fontSize:16,color:Colors.color2}}>Create a gift tag</Text>
    </TouchableHighlight>
</Text>
</View>
    </View>
  )
}

export default RegistryTags