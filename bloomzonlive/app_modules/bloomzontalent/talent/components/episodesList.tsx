import React, { memo } from 'react'
import { View } from 'react-native'
import EpisodeItem from './episodeItem'
import { blozomTalentState } from '../../../../redux/slices/bloomzonTalentSlice'
import { useSelector } from 'react-redux'
import { Video } from '../../interface'

const EpisodesList = memo(() => {
  const {CurrentSession,currentVideosList,currentVideo}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)
console.log({currentVideosList});
  return (
  <View>
<View style={{height:100,width:"100%"}}>
{CurrentSession?.[currentVideosList]?.map((video:Video,i:number)=>{
return <EpisodeItem video={video} key={i}/>
})};
</View>
  </View>
  )
})

export default EpisodesList
