import React, { useEffect, useState } from 'react'
import { Image, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import globStyle, { screenPadding, width } from '../../glob/style'
import { Colors } from '../../constants/Colors'
import ImageSelector from '../../utils/ImageSelector'
import { WinnersProduct } from '../bloomzontalent/productDetails/interface'
import { Product } from '../app.interface'
import { AntDesign, Feather, MaterialCommunityIcons } from '@expo/vector-icons'
import HeaderBackArrow from '../../utils/headerBackArrow'
import { StatusBar } from 'react-native';
import { BR } from '../../utils/height'
import { setBottomSheet, setBottomSheetComponent } from '../../redux/slices/blozomSearchSlice'
import { useDispatch } from 'react-redux'
import { setFile } from '../../redux/slices/giftRegistrySlice'
import { useFocusEffect } from 'expo-router'
const ImageSearch:React.FC = () => {
    const [searching,setSearching]=useState<boolean>(false);
    const [products,setProducts]=useState<WinnersProduct | Product>();
    const [imageUri,setImageUri]=useState<string>("");
    const dispatch=useDispatch();
    useFocusEffect(() => {
        StatusBar.setBarStyle('dark-content'); // This makes the status bar text dark, so it's visible on a white background
        // StatusBar.setBackgroundColor('#FFFFFF'); // This makes the status bar background white
        return () => {
          // Reset back to default when leaving the screen
          StatusBar.setBarStyle('default');
          StatusBar.setBackgroundColor(Colors.color2);
        };
      });
  return (
    <SafeAreaView>
        <StatusBar backgroundColor={Colors.white}/>
    <ScrollView style={{position:"relative",backgroundColor:Colors.white,width:"100%",height:"100%"}}>
        
        <View style={[{width:"100%",height:Platform.OS==="android" ?140:50},globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,{position:"absolute",paddingHorizontal:15}]}>
<HeaderBackArrow/>
<View style={[globStyle.flexItem,globStyle.alignCenter,{gap:5}]}>
<AntDesign size={18}color={Colors.darkGray} name='scan1'/>
<Text style={{color:Colors.darkGray,fontWeight:"bold"}}>Bloomzon Lens</Text>
</View>
<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,{gap:5}]}>
    <MaterialCommunityIcons color={Colors.darkGray} size={18} name="lightning-bolt"/>
    <Feather size={18}  color={Colors.darkGray} name="info"/>
    </View>
</View> 

<View style={[styles.container,globStyle.flexCenter,globStyle.flexItem]}>
<View>
    <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexCenter,{width:"100%"}]}>
<Image  source={imageUri ? {uri:imageUri}:require("../../assets/images/react-logo.png")} style={{width:"90%",height:width,borderRadius:10}}/>
</View>
<Text style={{fontWeight:"bold",fontSize:18,color:Colors.black,textAlign:"center",padding:2}}>Search with your photos</Text>
<Text style={{textAlign:"center",padding:5}}>Find similar product on Bloomzon</Text>
<BR height={10}/>
 <ImageSelector style={{backgroundColor:Colors.yellow,textAlign:"center",borderWidth:0,color:Colors.white,fontWeight:"bold"}} name='Upload a photo' onChange={(d,file)=>{
// console.log(d,file);
setImageUri(d.uri)
dispatch(setFile({fileUrl:d.uri }));
setTimeout(()=>{
dispatch(setBottomSheetComponent("image-search-result"))
dispatch(setBottomSheet(true));
console.log("dispatch called...");
},200)
    }}/> 
</View>

</View>
    </ScrollView>
    </SafeAreaView>
  )
}

const styles=StyleSheet.create({
    container:{
marginTop:100,
padding:screenPadding,
        height:600,
    }
})
export default ImageSearch