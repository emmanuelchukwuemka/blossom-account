import React, { useState } from 'react'
import { Alert, Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import globStyle from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import { FontAwesome } from '@expo/vector-icons'
import { useDispatch, useSelector } from 'react-redux'
import { Video } from '../../interface'
import { blozomTalentState, setCurrentVideo } from '../../../../redux/slices/bloomzonTalentSlice'
import { truncateString } from '../../../../logics/date'
import { downloadFile } from '../logics/downloadFiles'
import { E } from '@faker-js/faker/dist/airline-BnpeTvY9'
import { fireAfterStop } from '../../../../logics/lib'
import Spinner from 'util/custom/Spinner';
import { setBottomSheet, setBottomSheetComponent } from '../../../../redux/slices/blozomSearchSlice'

interface props{
video:Video
}
const EpisodeItem:React.FC<props> = ({video}) => {
    const dispatch=useDispatch();
    const {currentVideo}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)

    const go=()=>{
            dispatch(setCurrentVideo(video))
    }
    const [downloadProgress,setDownloadProgress]=useState<number>(0)
  return (
   <View style={[style.container,globStyle.flexItem,globStyle.flexStart,globStyle.flexGap10,{
    borderColor:Colors.color,
    borderWidth:currentVideo?.id==video.id ? 2:undefined
   }]}>
    <TouchableOpacity onPress={go} >
<ImageBackground  imageStyle={{borderRadius:10}} source={require('../../assets/videoIImageSample.jpeg')} style={[style.thumbNailImage,globStyle.flexItem,{justifyContent:"center",alignItems:"center"}]}>
<View  style={[globStyle.flexCenter,globStyle.alignCenter,globStyle.flexItem,style.playButton,{
    marginBottom:4,marginLeft:4
}]}>
<FontAwesome name="play" size={16} />
</View>

</ImageBackground>
</TouchableOpacity>
<View style={[globStyle.flexItem,{flexGrow:1,justifyContent:'flex-start'},globStyle.alignCenter]}>
    <TouchableOpacity onPress={go}  style={[{maxWidth:"65%",flexGrow:1}]}>
<Text style={[{fontWeight:'bold',paddingTop:10,paddingBottom:10},style.heading]}>
{truncateString(video.title,26)}
</Text>
<Text style={[style.subText]}>{truncateString(video.subTitle,30)} </Text>
</TouchableOpacity>


<View style={[globStyle.flexItem,globStyle.flexAround,{gap:20,marginLeft:-5}]}>
<View style={[globStyle.flexItem,globStyle.flexCenter,globStyle.alignCenter,{borderColor:Colors.lightGray}]}>
 <TouchableOpacity onPress={()=>downloadFile(video.url,(progress:number)=>{
fireAfterStop(()=>{
    setDownloadProgress(0)
    Alert.alert(
        "Download Successful",
        "The file has been successfully downloaded and saved to your local storage."
      );
      
},2000)
setDownloadProgress(progress)
 })}>
             {downloadProgress > 0 ? <Spinner size={20}/>:<FontAwesome color={Colors.gray} name='download' size={20} />}
            </TouchableOpacity>
</View>

<View style={[globStyle.flexItem,globStyle.flexCenter,globStyle.alignCenter,{borderColor:Colors.lightGray}]}>
 <TouchableOpacity onPress={()=>{
dispatch(setCurrentVideo(video))
dispatch(setBottomSheetComponent("episode-item-options"));
dispatch(setBottomSheet(true));
 }}>
              <FontAwesome color={Colors.gray} name='ellipsis-v' size={20} />
            </TouchableOpacity>
</View>

</View>

</View>
   </View>
  )
}

const style=StyleSheet.create({

    container:{
        width:"100%",
        borderRadius:10,
        minHeight:80,
        marginTop:10,
        backgroundColor:Colors.lighterGray,
        padding:6,
    },
    thumbNailImage:{
        width:100,
        height:"100%",
        borderRadius:10

    },
    heading:{
        color:'black',
        fontSize:18
    },
 
    subText:{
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
export default EpisodeItem
