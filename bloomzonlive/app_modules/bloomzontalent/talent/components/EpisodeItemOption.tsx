import React, { useMemo, useState } from 'react'
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { talentCatchStyles } from '../style'
import globStyle, { iconButtonStyle } from '../../../../glob/style'
import { Colors } from 'react-native/Libraries/NewAppScreen'
import { BR } from '../../../../utils/height'
import { Feather } from '@expo/vector-icons'
import { setBottomSheet } from '../../../../redux/slices/blozomSearchSlice'
import { useDispatch, useSelector } from 'react-redux'
import { blozomTalentState, setCurrentVideo, setCurrentVideosList } from '../../../../redux/slices/bloomzonTalentSlice'
import { shareFile } from '../logics/shareFile'
import { downloadFile } from '../logics/downloadFiles'

export const EpisodeItemOptions = () => {

  const {CurrentSession,currentVideo}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)


  const buttons =useMemo(()=>{
return [
  {
    icon:<Feather style={{fontSize:21}}  name='youtube'/>,
    name:"Download",
    click:async ()=>{
        
      dispatch(setBottomSheet(false));
      if(currentVideo){
      const url=await downloadFile(currentVideo?.url,(progress)=>{

      })
      Alert.alert(
        "Download Successful",
        "The file has been successfully downloaded and saved to your local storage at "+url
      );
    }
    }
  },
  {
    icon:<Feather style={{fontSize:21}} name='share-2'/>,
    name:"Share",
    click:()=>{
        if(currentVideo)shareFile(currentVideo.url)
    
      dispatch(setBottomSheet(false))
  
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
{currentVideo?.title||""}
</Text>
<TouchableOpacity style={[globStyle.flexCenter,iconButtonStyle.closeButton,globStyle.flexItem]} onPress={()=>{
          dispatch(setBottomSheet(false))
        }}><Text style={iconButtonStyle.closeButtonText}>✕</Text>
        </TouchableOpacity>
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

export default EpisodeItemOptions

const styles=StyleSheet.create({
hover:{
  backgroundColor:"#eeee"
}
})