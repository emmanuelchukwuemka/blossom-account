import React, { useCallback } from 'react'
import { ImageBackground, ScrollView, StyleSheet, Text, TouchableHighlight, View } from 'react-native'
import globStyle, { height, screenPadding, width } from '../../../../../glob/style'
import { Colors } from '../../../../../constants/Colors'
import { useSelector } from 'react-redux'
import { blozomRegistryState } from '../../../../../redux/slices/giftRegistrySlice'
import { formatToCamelCase, getTimeAgoString } from '../../../../../logics/lib'
import MyImage from '../../../../../utils/image'
import { current } from '@reduxjs/toolkit'
import { BR } from '../../../../../utils/height'
import { LinearGradient } from 'expo-linear-gradient'
import { AntDesign, Entypo, Feather, FontAwesome5 } from '@expo/vector-icons'
import moment from 'moment'
import { parse } from '../../../../../logics/date'
import ClosetInfo from '../BrandDetails-Components/ClosetInfo'
import LoveNotesTaps from '../BrandDetails-Components/LoveNotesTaps'
import SharedProductsList from '../BrandDetails-Components/SharedProductsList'
import NewPoshersList from '../BrandDetails-Components/NewPoshersList'
import BrandsIFollow from '../BrandDetails-Components/BrandsIFollow'
import { useFocusEffect, useNavigation } from 'expo-router'

const AboutBrand = () => {
    const {currentShoppingBrand}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
    const navigation=useNavigation();
    useFocusEffect(useCallback(()=>{
        navigation.setOptions({
            headerTitle:()=><View style={{paddingVertical:16}}><Text style={{fontWeight:"bold",fontSize:18}}>About @{formatToCamelCase(currentShoppingBrand?.brandIdentificationName||"").toLowerCase()} </Text></View>,   
        })
    },[currentShoppingBrand]))

    const iconSize=width-(width/4);
  return (
    <ScrollView style={{backgroundColor:Colors.white}}>
<ImageBackground source={{uri:currentShoppingBrand?.backgroundImage||"https://res.cloudinary.com/dms52tipw/image/upload/v1737537191/xymjjnark5cuk8a0hti5.jpg"}} style={[styles.container]}>
<View style={[styles.overlay,globStyle.flexItem,globStyle.justifyCenter]}>
<MyImage uri={currentShoppingBrand?.profilePic||""} width={iconSize} height={iconSize} style={{borderRadius:iconSize/2,backgroundColor:Colors.white,height:iconSize,width:iconSize}}/>

</View>
</ImageBackground>

<View style={{padding:screenPadding}}>
<Text style={{fontWeight:"bold",fontSize:16}}>{"Owner name unvailable"}</Text>
<BR height={10}/>
<LinearGradient  style={{borderRadius:20,padding:10,paddingHorizontal:20,alignSelf:"flex-start"}} colors={[Colors.yellow,"rgb(226, 191, 114)"]}

start={{ x: 0, y: 0 }} 
end={{ x: 1, y: 0 }} // Moves gradient from left to right (horizontal)
>
    <View style={[globStyle.alignCenter,globStyle.flexItem,globStyle.flexGap10]}>
        <Entypo size={20} color={Colors.white} name="star"/> <Text style={{color:Colors.white,fontWeight:"bold"}}>POSH AMBASSADOR</Text>
    </View>
</LinearGradient>
<BR height={10}/>
<View style={[globStyle.flexGap10,globStyle.flexItem,globStyle.alignCenter]}>
    <AntDesign size={20} name="infocirlceo"/>
    <Text>Posher since {moment(currentShoppingBrand?.posherSinceDate).format("MMMM YYYY")}</Text>
</View>
<BR height={10}/>
<View style={[globStyle.flexGap10,globStyle.flexItem,globStyle.alignCenter]}>
    <FontAwesome5 size={20} name="shipping-fast"/>
    <Text>Average ship time <Text style={{fontWeight:"bold"}}>{currentShoppingBrand?.averageShippingTime}</Text></Text>
</View>
<BR height={10}/>
<View style={[globStyle.flexGap10,globStyle.flexItem,globStyle.alignCenter]}>
    <Entypo size={20} name="time-slot"/>
    <Text>Last Active <Text style={{fontWeight:"bold"}}> {getTimeAgoString(currentShoppingBrand?.lastActive|| new Date().toISOString())}</Text></Text>
</View>
<BR height={10}/>
<View style={[globStyle.flexGap10,globStyle.flexItem,globStyle.alignCenter]}>
    <Entypo size={20} name="location-pin"/>
    <Text>Location <Text style={{fontWeight:"bold"}}> {currentShoppingBrand?.locationString}</Text></Text>
</View>
<BR height={10}/>
<View style={[globStyle.flexGap10,globStyle.flexItem,globStyle.alignCenter]}>
    <AntDesign size={20} name="tagso"/>
    {parse(currentShoppingBrand?.tags||"[]").map((e:string,i:number)=>{
return <Text key={i} style={{padding:5,borderRadius:5,fontSize:12,backgroundColor:Colors.lightGray}}>{e}</Text>
    })}<Text></Text>
</View>
<BR height={10}/>
<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexEnd,{
    borderBottomColor:Colors.lightGray,borderBottomWidth:1,
    paddingVertical:16
}]}>
    <TouchableHighlight><Text style={{color:Colors.black,fontWeight:"bold"}}>{"Meet the Posher"}</Text></TouchableHighlight>
</View>
<BR height={10}/>

<ClosetInfo/>

</View>

<View style={[{width},globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,globStyle.flexGap10]}>
    <View style={[{backgroundColor:Colors.black},globStyle.flexItem,globStyle.flexBetween,{
        width:"50%",
     height:52,
     overflow:"hidden"
    }]}>
        <View style={{padding:5,paddingHorizontal:25}}><Text style={{color:Colors.white,fontWeight:"bold"}}>Seller</Text>
        <Text style={{color:Colors.white,fontWeight:"bold"}}>Discount</Text>

        </View>
        <View style={{backgroundColor:Colors.white,width:50,height:60*2,
            transform:[
                {
                    rotate:"-30deg"
                }
            ],
            marginTop:-50
        }}><Text></Text></View>
    </View>

    <View style={{width:"50%"}}><Text>{currentShoppingBrand?.sellerDiscount} OFF 2 or more items from this Closet</Text></View>
</View>







<View style={{height:height}}>
<LoveNotesTaps/>
</View>

<SharedProductsList/>

<BR height={20}/>
<NewPoshersList/>
<BR height={20}/>
<BrandsIFollow/>


    </ScrollView>
  )
}

export default AboutBrand

const styles=StyleSheet.create({
    container:{
height:300,
width:width,
backgroundColor:Colors.black
    },
    overlay:{
width:"100%",
height:"100%",
padding:screenPadding,
backgroundColor:"rgba(0, 0, 0, 0.29)"
    }
})