import React, { useMemo, useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { talentCatchStyles } from '../style'
import globStyle, { iconButtonStyle } from '../../../../glob/style'
import { Colors } from 'react-native/Libraries/NewAppScreen'
import { BR } from '../../../../utils/height'
import { Feather } from '@expo/vector-icons'
import { setBottomSheet } from '../../../../redux/slices/blozomSearchSlice'
import { useDispatch, useSelector } from 'react-redux'
import { blozomTalentState, setCurrentVideo, setCurrentVideosList } from '../../../../redux/slices/bloomzonTalentSlice'
import { shareFile } from '../logics/shareFile'
import { router } from 'expo-router'

export const ViewControls = () => {

  const {CurrentSession}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)
  const tags=[(CurrentSession?.minYearOld||13)+"+", "UHD", "X-RAY", "HDR"]


  const buttons =useMemo(()=>{
return [
  {
    icon:<Feather style={{fontSize:21}}  name='youtube'/>,
    name:"Play Trailer",
    click:()=>{
          dispatch(setCurrentVideo(CurrentSession?.['videos' as 'videos'][0]||null))
          dispatch(setCurrentVideosList('trailers'))
      
      dispatch(setBottomSheet(false))
      router.push("/talent-catch-screens/season-videos" as never)
    }
  },
  {
    icon:<Feather style={{fontSize:21}} name='play'/>,
    name:"Play S1 E1 free with ads",
    click:()=>{
      dispatch(setCurrentVideo(CurrentSession?.['videos' as 'videos'][0]||null))
      dispatch(setCurrentVideosList('videos'))
      dispatch(setBottomSheet(false))
      router.push("/talent-catch-screens/season-videos" as never)

    }
  },
  {
    icon:<Feather style={{fontSize:21}} name='plus'/>,
    name:"Watch list",
    click:()=>{
      // dispatch(setCurrentVideo(CurrentSession?.['videos' as 'videos'][0]||null))
      // dispatch(setCurrentVideosList('videos'))
      // dispatch(setBottomSheet(false))
      // navigation.navigate("SeasonVideos" as never) 
    }
  },
  {
    icon:<Feather style={{fontSize:21}} name='download'/>,
    name:"Download",
    click:()=>{
      dispatch(setCurrentVideo(CurrentSession?.['videos' as 'videos'][0]||null))
      dispatch(setCurrentVideosList('videos'))
      dispatch(setBottomSheet(false))
      router.push("/talent-catch-screens/season-videos" as never)


    }
  },
  {
    icon:<Feather style={{fontSize:21}} name='share-2'/>,
    name:"Share",
    click:()=>{
      // dispatch(setCurrentVideo(CurrentSession?.['videos' as 'videos'][0]||null))
      // dispatch(setCurrentVideosList('videos'))
      // dispatch(setBottomSheet(false))
      // navigation.navigate("SeasonVideos" as never) 
      if(CurrentSession?.videos?.[0])shareFile(CurrentSession?.videos?.[0].url||"")
    }
  },
  {
    icon:<Feather style={{fontSize:21}} name='info'/>,
    name:"View Details",
    click:()=>{
      dispatch(setCurrentVideo(CurrentSession?.['videos' as 'videos'][0]||null))
      dispatch(setCurrentVideosList('videos'))
      router.push("/talent-catch-screens/season-videos" as never)

    }
  }
  
]
  },[])

  const [pressedButtonIndex, setPressedButtonIndex] = useState<number | null>(null);
const dispatch=useDispatch();
  
  return (
    <View>
      <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,{width:"99%"}]}>
<Text style={{fontWeight:"bold",fontSize:17,maxWidth:"80%"}}>
{CurrentSession?.heading||""}
</Text>
<TouchableOpacity style={[globStyle.flexCenter,iconButtonStyle.closeButton,globStyle.flexItem]} onPress={()=>{
          dispatch(setBottomSheet(false))
        }}><Text style={iconButtonStyle.closeButtonText}>✕</Text>
        </TouchableOpacity>
</View>

<View style={[globStyle.flexItem,globStyle.alignCenter,{gap:5}]}>
    {tags.map((e:string,i:number)=><View key={i} style={[talentCatchStyles.badge,{backgroundColor:"#E4E4E4"}]}>
        <Text style={{textAlign:"center",color:"#707070",fontWeight:"condensedBold"}}>{e}</Text>
    </View>)}
</View>
<BR height={10}/>


{/* 
<TouchableOpacity style={[globStyle.alignCenter,globStyle.flexItem,{gap:12,height:40,borderRadius:10,borderColor:"#eeee",borderBottomWidth:2}]}>
  <Feather style={{fontSize:21}} style={{fontSize:21}} name='youtube'/>
  <Text style={{fontSize:15}}>Play Trailer</Text>
</TouchableOpacity> */}


{buttons.map((button:typeof buttons[0],i:number)=><TouchableOpacity onPress={()=>{
  button.click();
}} key={i} style={[globStyle.alignCenter,globStyle.flexItem,{gap:12,height:60,borderRadius:10},
pressedButtonIndex===i? styles.hover:{}

]}>
  {button.icon}
  <Text style={{fontSize:15}}>{button.name}</Text>
</TouchableOpacity>)}



    </View>
  )
}

export default ViewControls

const styles=StyleSheet.create({
hover:{
  backgroundColor:"#eeee"
}
})