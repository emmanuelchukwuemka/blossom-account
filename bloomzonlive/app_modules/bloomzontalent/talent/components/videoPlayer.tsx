











import { useEvent } from 'expo';
import { TimeUpdateEventPayload, useVideoPlayer, VideoView } from 'expo-video';
import React, { memo, useCallback, useEffect, useState } from 'react'
import { videoSource } from '../../../blozomSearch/components/LearnMoreVideo';
import { Video } from '../../interface';
import { width } from '../../../../glob/style';
import { useSelector } from 'react-redux';
import { blozomTalentState } from '../../../../redux/slices/bloomzonTalentSlice';
import { useFocusEffect } from 'expo-router';

interface props{
    // currentVideo:Video,
    setPlayer:(prop:any)=>void,
    ended:()=>void,
    shouldAutoPlay?:boolean,
    urlFromOrigin?:string,
    showAds?:()=>void,
    lastCurrentTime?:number | null,
    setLastCurrentTime?:(time:number | null)=>void,
    AdsDivider?:number
}
const VideoPlayer:React.FC<props> = ({setPlayer,ended,shouldAutoPlay,urlFromOrigin,showAds,lastCurrentTime,setLastCurrentTime,AdsDivider}) => {
  const {currentVideo}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)

    const player = useVideoPlayer(urlFromOrigin || currentVideo?.url||videoSource, (player) => {
      player.loop = false; // Enables looping
      (shouldAutoPlay || urlFromOrigin)? player.play():null;
      if(lastCurrentTime){

      player.seekBy(lastCurrentTime)
      if(setLastCurrentTime)setLastCurrentTime(null)
      }
    });
    const [hasEnded, setHasEnded] = useState(false);

    useEffect(() => {
      // Reset the ended flag whenever the video source changes
      setHasEnded(false);
      setHasEnded2(false)
    }, [currentVideo]);
    const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });
    useFocusEffect(
      useCallback(() => {
        // Runs when the screen is focused
        console.log("Screen is focused");
  
        return () => {
          try{
          if(isPlaying)player.pause();
          }
          catch(err){
            console.log(err);
          }
        };
      }, [])
    );
    
   
const [hasEnded2,setHasEnded2]=useState<boolean>(false);
    useEffect(() => {
      let intervalId:any;
      if(isPlaying){
        const run=() => {
          if(isPlaying){
        
  //ads in the mid of the video
  // if(showAds && !hasEnded2){
  // // const time=player.duration /(AdsDivider||3);//3 place in the video
  // if(player.currentTime==0){
  //   showAds();
  //   setHasEnded2(true)
  // }
  // }
  //end ads 
  
     if(Math.floor(player.currentTime)>=Math.floor(player.duration-0.5) && player.duration > 2 && !hasEnded){
     ended()
     player.currentTime=0
     setHasEnded(true)
    //  clearInterval(intervalId)
     console.log("ended from video player called")
     }
          }
          else{
            console.log("video is not playing")
            
          }
          intervalId =setTimeout(()=>run(), 500);
        }
     run()
    }
    else{
      if(intervalId)clearTimeout(intervalId);
    }
      return ()=>{
        if(intervalId)clearTimeout(intervalId);
        console.log("should cleared interval now!")
      }
    }, [isPlaying,currentVideo]);
    useEffect(()=>{
setPlayer(player)

    },[player])
  return (
     <VideoView   style={{
            height:200,
            borderRadius:2,
            width:width
          }} player={player} allowsFullscreen allowsPictureInPicture />
    
  )
}

export default memo(VideoPlayer)
