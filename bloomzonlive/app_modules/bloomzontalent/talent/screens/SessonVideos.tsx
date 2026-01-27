import React, {useCallback, useEffect, useState} from 'react'
import {  ScrollView, StyleSheet, Text, TouchableOpacity, View, Linking,Alert, Platform } from 'react-native'
import globStyle, { height, screenPadding, width } from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import { Feather, FontAwesome, FontAwesome5,EvilIcons } from '@expo/vector-icons'
import { talentCatchStyles } from '../style'
import { BR } from '../../../../utils/height'
import { ViewButtonsControls } from '../components/VideoButtonsControls'
import SwipableTaps from '../components/swipableTaps'
import { useDispatch, useSelector } from 'react-redux'
import { blozomTalentState, setCurrentSession, setCurrentVideo, setCurrentVideosList } from '../../../../redux/slices/bloomzonTalentSlice'
import { Video } from '../../interface'
import VideoPlayer from '../components/videoPlayer'
import AdsVideoCover from '../components/AdsVideoCover'
import { useEvent } from 'expo'
import MyButton from '../../../../utils/button'
import ImageAds from '../components/ImageAds'
import AdsSelector from '../logics/adsSelector'
import { Ads } from '../../sampleAdsVideos'
import { random, truncateString } from '../../../../logics/date'
import { downloadFile, locateFile } from '../logics/downloadFiles'
import { fireAfterStop } from '../../../../logics/lib'
import useSession from '../../hooks/useSessions'
import { useFocusEffect } from 'expo-router'
import { StatusBar } from 'react-native'
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors'
import { CustomMenu } from 'util/custom/custom-menu'
import Spinner from 'util/custom/Spinner'

const SeasonVideos = () => {
    
        const {CurrentSession,currentVideo,currentVideosList}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)

    const [adsPlayed,setAdsPlayed]=useState<Ads[]>([]);
const [currentAdsPlaying,setCurrentAdsPlaying]=useState<Ads | null>()
        const tags=(CurrentSession?.tags || CurrentSession?.tags1) ? [(CurrentSession?.minYearOld||13)+"+",...(CurrentSession?.tags || CurrentSession?.tags1 ||[])]: [(CurrentSession?.minYearOld||13)+"+", "UHD", "X-RAY", "HDR"];
        const [isAds,setIsAds]=useState<boolean>(true);
        const [playButtonText,setPlayButtonText]=useState<string>("Play E1 S1");
        const [player,setPlayer]=useState<any>()
        const [adsPlayer,setAdsPlayer]=useState<any>()
        const [shouldAutoPlay,setShouldAutoPlayer]=useState<boolean>(false)
        const dispatch=useDispatch()
        const sessionsListMethods=useSession()
const videoEnded=()=>{
    console.log("ended")
    
    const videos=CurrentSession?.[currentVideosList];
    videos?.map((video:Video,i:number)=>{
if(video.id==currentVideo?.id){
    const nextVideo=videos[i+1];
    if(nextVideo){
dispatch(setCurrentVideo(nextVideo))
setShouldAutoPlayer(true)
    }
    else{
setShouldAutoPlayer(false)
        // if(player.isPlaying)player.pause();
        // else console.log('no player now')
dispatch(setCurrentVideo(videos[0]||null))

    }
}
    })
    // dispatch(setCurrentVideo())
}
       


const closeAds=()=>{
    setAdsDivider(random(0,4));
    if(isAds)setIsAds(false);
    if(isImageAds)setIsImageAds(false)
        setCurrentAdsPlaying(null)
    if(currentAdsPlaying){
        adsPlayed.push(currentAdsPlaying)
        setAdsPlayed([...adsPlayed,currentAdsPlaying])
    }
    videoEnded()//go to next video
}

const [currentTime,setCurrentTime]=useState<number | null>(null);
const [AdsDivider,setAdsDivider]=useState<number>(3);
const showAds=()=>{
    console.log('showAds called')
//    if(player)setCurrentTime(player.currentTime)
const Ads=AdsSelector();
setCurrentAdsPlaying(Ads)
if(!isAds)setIsAds(true);
console.log({Ads});
    if(isImageAds)setIsImageAds(Ads.banner && !Ads.video)
}

const videoAdsEnded=()=>{
    closeAds()
}


const [isImageAds,setIsImageAds]=useState<boolean>(true)



const [screenIsFocused,setScreenIsFocused]=useState<boolean>(false);
         useFocusEffect(
                useCallback(() => {
                  // Runs when the screen is focused
                  setScreenIsFocused(true)
                  return () => {
                    setScreenIsFocused(false)
                  };
                }, [])
              );

              useEffect(()=>{
if(currentVideo){
    setPlayButtonText("Play "+(currentVideo?.title|| CurrentSession?.heading || ""))
}
              },[currentVideo,CurrentSession])
const [downloadProgress,setDownloadProgress]=useState<number>(0)
useEffect(() => {
    setIsImageAds((currentAdsPlaying?.banner && !currentAdsPlaying?.video) || false)
}, [currentAdsPlaying]);
              if(!screenIsFocused)return <View style={{flex:1}}>   <StatusBar barStyle='light-content'  backgroundColor={GENERAL}/></View>
   return (<>
<View style={styles.videoContainer}>
    <StatusBar barStyle='light-content'  backgroundColor={GENERAL}/>
    {currentVideo && (isAds ? <AdsVideoCover onSkipAds={()=>{
       closeAds()

    }} >
         {isImageAds ? <ImageAds onEnd={()=>{
            closeAds()
         }}  img={currentAdsPlaying?.banner}/>:<VideoPlayer shouldAutoPlay={shouldAutoPlay} urlFromOrigin={currentAdsPlaying?.video||""} ended={videoAdsEnded} setPlayer={setAdsPlayer}/>}</AdsVideoCover>:<VideoPlayer setLastCurrentTime={setCurrentTime} lastCurrentTime={currentTime}  showAds={showAds} AdsDivider={AdsDivider} shouldAutoPlay={shouldAutoPlay}  ended={showAds}  setPlayer={setPlayer} />
    )}
</View>

  <ScrollView style={{
    padding:screenPadding,
    backgroundColor:Colors.white
}}>


    {currentAdsPlaying &&<>
        <BR height={2}/>
        <MyButton onPress={()=>{
        try{
              Linking.openURL(currentAdsPlaying.websiteUrl).catch(() =>
                  Alert.alert('Error', 'Something went wrong')
                );
        }
        catch(err:any){
Alert.alert("Fail to open url",err.message)
        }
    }} style={{backgroundColor:Colors.color2,display:"flex",alignItems:"center",justifyContent:'center',flexDirection:"row"}}>
        <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexGap5]}><Text style={{color:Colors.white,fontWeight:"bold"}}>{currentAdsPlaying.buttonText}</Text>
        
<EvilIcons name='external-link' size={20} color="white"/>
        
        </View>
    </MyButton>
<BR height={4}/>
    </>}
<BR height={5}/>
<View>
 <CustomMenu

  trigger={({ onPress }) => {
    return (
      <TouchableOpacity
        onPress={onPress}
        style={[
          talentCatchStyles.badge,
          { backgroundColor: "rgb(229, 238, 241)" },
        ]}
      >
        <Text>
          Session - {truncateString(CurrentSession?.heading || "", 16)}{" "}
          <FontAwesome size={18} name="angle-down" />
        </Text>
      </TouchableOpacity>
    );
  }}
>
  {sessionsListMethods.loading ? (
    <CustomMenu.Item>
      <Text>
        Loading... <Spinner size={16} />
      </Text>
    </CustomMenu.Item>
  ) : (
    sessionsListMethods.data.map((e, i: number) => (
      <CustomMenu.Item
        key={i}
        onPress={() => {
          dispatch(setCurrentSession(e));
          dispatch(setCurrentVideo(e.videos[0]));
          dispatch(setCurrentVideosList("videos"));
        }}
      >
        <Text>Season - {e.heading}</Text>
      </CustomMenu.Item>
    ))
  )}
</CustomMenu>
</View>
<BR height={10}/>
<View>
    <MyButton onPress={()=>{
        if(currentVideosList!=="videos"){
            dispatch(setCurrentVideosList("videos"));
        }
        else{
           if(player){
             player?.playing ? player.pause():player?.play();
             
        }
    }
    }} style={{backgroundColor:Colors.yellow,display:"flex",alignItems:"center",justifyContent:'center',flexDirection:"row"}}>
        <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexGap10]}><FontAwesome5 color={Colors.white} name='play'/> <Text style={{color:Colors.white,fontWeight:"bold"}}>{playButtonText}</Text></View>
    </MyButton>
<BR height={5}/>
    <MyButton onPress={async ()=>{
if(currentVideo?.url){
 const url=await   downloadFile(currentVideo?.url||"",(downloadProgress)=>{
console.log({downloadProgress})
setDownloadProgress(downloadProgress)
fireAfterStop(()=>setDownloadProgress(0),3000);
})
locateFile( Platform.OS==="android"?url.contentUri: url.fileUri  as string);
}
    }} style={{backgroundColor:'white',borderColor:Colors.yellow,borderWidth:2,display:"flex",alignItems:"center",justifyContent:'center',flexDirection:"row"}}>
        <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexGap10]}><Feather color={Colors.yellow} name='download'/> <Text style={{color:Colors.yellow,fontWeight:"bold"}}>{downloadProgress > 0 ? <>Downloading... {truncateString(CurrentSession?.heading||"",16)} {Math.floor(downloadProgress*100)}%</>:<>Download {truncateString(CurrentSession?.heading||"",16)}</>}</Text></View>
    </MyButton>

</View>
<ViewButtonsControls/>
<BR height={10}/>
<View style={[globStyle.flexItem,globStyle.alignCenter,{gap:5}]}>
    {tags.map((e:string,i:number)=><View key={i} style={[talentCatchStyles.badge,{backgroundColor:"#E4E4E4"}]}>
        <Text style={{textAlign:"center",color:"#707070",fontWeight:"condensedBold"}}>{e}</Text>
    </View>)}
</View>


<BR height={10}/>

<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexStart,globStyle.flexGap16]}>
<View>
    <Text style={{textDecorationLine:"underline"}}>
        Languages: Audio(5) 
    </Text>
</View>

<View>
    <Text style={{textDecorationLine:"underline"}}>
        Languages: Audio(5) 
    </Text>
</View>

</View>

<BR height={10}/>


<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexStart,globStyle.flexGap10]}>
<View  style={[talentCatchStyles.badge,{backgroundColor:"#E4E4E4",padding:10,borderRadius:1}]}>
    <Text>
    Unscripted
    </Text>
</View>

<View  style={[talentCatchStyles.badge,{backgroundColor:"#E4E4E4",padding:10,borderRadius:1}]}>
    <Text>
       Special Interest
    </Text>
</View>
</View>
<BR height={10}/>
<View>
<SwipableTaps/>
<BR height={150}/>

</View>
<BR height={50}/>
    </ScrollView>
    </>
  )
}

export default SeasonVideos

const styles=StyleSheet.create({
    videoContainer:{
        width:width,
padding:0,
margin:0,
        height:200,
        backgroundColor:Colors.color,
        borderRadius:5
    }
})
