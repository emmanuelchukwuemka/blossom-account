import React, { useEffect, useRef, useState } from "react";
import { View, ActivityIndicator, Image, StyleSheet, TouchableOpacity } from "react-native";
import { createVideoPlayer, VideoPlayer, VideoView } from "expo-video";
import { Ionicons } from "@expo/vector-icons";
import { bloomzon_live_stream } from "../../types/bloomzonlive.types";
import { router } from "expo-router";

interface Props {
item:bloomzon_live_stream
}
const TopStreamItem: React.FC<Props> = ({ item}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
const player=useRef<VideoPlayer>(null);
useEffect(()=>{
  console.log("top stream item mounted...")
    if(item?.videoUrl){
// player.current=createVideoPlayer({uri:item?.videoUrl})
    }

},[]);

  // useEffect(() => {
  //   if(player){
  //     if(player.current){
  //       player.current.addListener("statusChange",(payload)=>{
  //         setIsLoading(payload.status === "loading");
  //       })
  //     }
  //   }
  // },[player])
  return (
    <View style={styles.container}>
      {/* Thumbnail shown until video starts */}
   
        <Image source={{ uri: item?.coverUrl }} style={styles.thumbnail} resizeMode="cover" />
      

      {/* Video
     {player?.current && item?.videoUrl && <VideoView
      player={player?.current as any}
        style={styles.video}
      />} */}

      {/* Spinner while loading */}
      {/* {isLoading && item?.videoUrl && (
        <ActivityIndicator size="large" color="#fff" style={styles.spinner} />
      )} */}

      {/* Controls */}
      <View style={styles.controls}>
        {/* Play / Pause */}
        <TouchableOpacity style={styles.controlsButton} onPress={() => {
          router.push({
         pathname:"/(tabs)/bloomzon-live-stream",
            params: {item:JSON.stringify(item)} as any
          })
        }}>
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={32}
            color="white"
          />
        </TouchableOpacity>

        {/* Mute / Unmute */}
        <TouchableOpacity  style={styles.controlsButton}  onPress={() => setIsMuted(!isMuted)}>
          <Ionicons
            name={isMuted ? "volume-mute" : "volume-high"}
            size={32}
            color="white"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TopStreamItem;

const styles = StyleSheet.create({
  controlsButton:{
    width:50,
    height:50,
    borderRadius:25,
    backgroundColor:'#000000a9',
    display:'flex',
    alignItems:'center',
    justifyContent:"center"
  },
  container: {
    width: "100%",
    height: 220,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 0,
    overflow: "hidden",
  },
  video: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  spinner: {
    position: "absolute",
    alignSelf: "center",
  },
  controls: {
    position: "absolute",
    bottom: 10,
    left: 10,
    flexDirection: "row",
    gap: 20,
  },
});
