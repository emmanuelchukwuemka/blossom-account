import React, { useMemo, useState } from 'react'
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import globStyle from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import { Menu } from 'native-base'
import { Feather, FontAwesome } from '@expo/vector-icons'
import { useDispatch, useSelector } from 'react-redux'
import { setBottomSheet, setBottomSheetComponent } from '../../../../redux/slices/blozomSearchSlice'
import { TalentSession, Video } from '../../interface'
import moment from 'moment'
import { blozomTalentState, setCurrentSession, setCurrentVideo, setCurrentVideosList } from '../../../../redux/slices/bloomzonTalentSlice'
import { truncateString } from '../../../../logics/date'
import { router } from 'expo-router'

interface props{
    item:TalentSession
}
const TalentListItem:React.FC<props> = ({item}) => {
    const dispatch=useDispatch();
const {currentVideosList}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)
const thumbnail_video:Video | undefined=(item?.videos||[] as Video[]).filter((e:Video)=>{
 return e.thumbnail
 })?.[0];
// console.log(item?.videos?.[0]);
 const open=()=>{
    dispatch(setCurrentSession(item))
              dispatch(setCurrentVideosList('videos'))
    dispatch(setCurrentVideo(item[currentVideosList||'videos' as "videos"]?.[0]));
    // navigation.navigate("SeasonVideos" as never);
    router.push("/talent-catch-screens/season-videos" as never)
}
  return (
   <View style={[style.container,globStyle.flexItem,globStyle.flexStart,globStyle.flexGap10]}>
<TouchableOpacity style={{alignSelf:"flex-start",height:"auto"}} onPress={open} >
<ImageBackground imageStyle={{borderRadius:10}} source={thumbnail_video ? {uri:thumbnail_video.thumbnail}: require('../../assets/videoIImageSample.jpeg')} style={[style.thumbNailImage,globStyle.flexCenter,globStyle.flexItem]}>
<View style={[globStyle.flexCenter,globStyle.alignCenter,globStyle.flexItem,style.playButton,{
    marginBottom:4,marginLeft:4
}]}>
<FontAwesome name="play" size={16} />
</View>
</ImageBackground>
</TouchableOpacity>
<View style={[globStyle.flexItem,{flexGrow:1,justifyContent:'flex-start'},globStyle.alignCenter]}>
    <TouchableOpacity onPress={open} style={[{maxWidth:"70%",flexGrow:1}]}>
<Text style={[{fontWeight:'bold',paddingTop:10,paddingBottom:10},style.heading]}>
{truncateString(item.heading,30)}
</Text>
<Text style={[style.date]}>{moment(item.date).format('Do MMM YYYY')}</Text>
</TouchableOpacity>
<View style={[globStyle.flexItem,globStyle.flexCenter,globStyle.alignCenter,{borderColor:Colors.lightGray,borderWidth:3,borderRadius:15,marginLeft:-16,width:30,height:30}]}>
 <TouchableOpacity onPress={()=>{
    console.log("show menu fired....");
    dispatch(setCurrentSession(item))
    dispatch(setBottomSheetComponent("ViewControls"))
    dispatch(setBottomSheet(true));

 }}>
              <FontAwesome color={Colors.gray} name='ellipsis-v' size={16} />
            </TouchableOpacity>
</View>
</View>
   </View>
  )
}

const style=StyleSheet.create({

    container:{
        width:"100%",
        borderRadius:10,
        minHeight:100,
        maxHeight:100,
       
        marginTop:10,
        backgroundColor:Colors.white,
        padding:6,
    },
    thumbNailImage:{
        width:130,
        height:"100%",
        borderRadius:10

    },
    heading:{
        color:'black',
        fontSize:18
    },
 
    date:{
color:Colors.gray,
fontSize:12
    },
    playButton:{
        width:30,
        height:30,
        borderRadius:15,
        backgroundColor:Colors.white,
        justifyContent:"center",
        padding:0,
        borderWidth:0
    }
})
export default TalentListItem
