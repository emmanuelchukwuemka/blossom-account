import React, { useEffect, useMemo, useRef, useState } from "react";
import { View, TouchableOpacity, Text, StyleSheet, Platform, PermissionsAndroid, Alert } from "react-native";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import globStyle, { height, statusBarHeight } from "../../../glob/style";

// Conditional imports for web compatibility
let createAgoraRtcEngine: any;
let ChannelProfileType: any;
let ClientRoleType: any;
let IRtcEngine: any;
let RtcSurfaceView: any;

if (Platform.OS !== 'web') {
  try {
    const agoraModule = require('react-native-agora');
    createAgoraRtcEngine = agoraModule.createAgoraRtcEngine;
    ChannelProfileType = agoraModule.ChannelProfileType;
    ClientRoleType = agoraModule.ClientRoleType;
    IRtcEngine = agoraModule.IRtcEngine;
    RtcSurfaceView = agoraModule.RtcSurfaceView;
  } catch (error) {
    console.warn('Agora SDK not available:', error);
  }
} else {
  // Import web fallback for web platform
  const { 
    createAgoraRtcEngine: webCreateAgoraRtcEngine,
    ChannelProfileType: webChannelProfileType,
    ClientRoleType: webClientRoleType,
    IRtcEngine: webIRtcEngine,
    RtcSurfaceView: webRtcSurfaceView 
  } = require('../../../utils/agora-web-fallback');
  
  createAgoraRtcEngine = webCreateAgoraRtcEngine;
  ChannelProfileType = webChannelProfileType;
  ClientRoleType = webClientRoleType;
  IRtcEngine = webIRtcEngine;
  RtcSurfaceView = webRtcSurfaceView;
}
import { api, bloomzonlive_api } from "../../../configs/api";
import WaitingForHost from "./Waiting";
import { useDispatch, useSelector } from "react-redux";
import { BloomzonTvAppState, setAgoraToken } from "../redux-store/bloomzon-tv.slice";



const APP_ID = process.env.EXPO_PUBLIC_AGORA_APP_ID ?? '';

interface LiveVideoCardProps {
  UID:number,
  CHANNEL_NAME:string,
  onCommentIconClick:()=>void
}

const LiveVideoCard: React.FC<LiveVideoCardProps> = ({
  UID,
  CHANNEL_NAME,
  onCommentIconClick
}) => {
  //if none go to bloomzon UID
  if(!UID)UID=123456
  const [isLive, setIsLive] = useState<boolean>(true);
  const [isFullScreen, setIsFullScreen] = useState<boolean>(false);
  const [showComment,setShowComment]=useState<boolean>(false);



   const [token, setToken] = useState<string | null>();
    const [remoteUid, setRemoteUid] = useState<number | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const agoraToken  = useSelector((root:{bloomzontv:BloomzonTvAppState})=>root.bloomzontv.agoraToken);
    const dispatch = useDispatch();
    const agoraEngine = useRef<IRtcEngine | null>(null);
  const [muted, setMuted] = useState<boolean>(false);
  const user_uid=useMemo(() =>Math.floor(Math.random()*9999 ),[])
   const requestPermissions = async () => {
      // if (Platform.OS === 'android') {
      //   const granted = await PermissionsAndroid.requestMultiple([
      //     PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      //   ]);
      //   return granted['android.permission.RECORD_AUDIO'] === PermissionsAndroid.RESULTS.GRANTED;
      // }
      return true;
    };
  
    const generateAgoraToken = async () => {
      try {
        if(!UID||!CHANNEL_NAME)return
        setLoading(true);
        const res = await bloomzonlive_api.post(`/get-agora-token/`, {
          channelName: CHANNEL_NAME||"bloomzon-tv",
          uid: user_uid,
          role: 'audience', // 👈 Important
        });
  
        const data = await res.data;
        // setToken(data.token);
        dispatch(setAgoraToken(data.token));
      } catch (error) {
        console.error('Token fetch error:', error);
        Alert.alert('Failed to get token');
      } finally {
        setLoading(false);
      }
    };
    const initAgora = async () => {
             if(!UID||!CHANNEL_NAME)return
      const permissionGranted = await requestPermissions();
      if (!permissionGranted) {
        Alert.alert('Permission denied');
        return;
      }
  
      try {
        const engine = createAgoraRtcEngine();
        agoraEngine.current = engine;
  console.log("creating audience rtc engine ")
        engine.initialize({
          appId: APP_ID,
          channelProfile: ChannelProfileType.ChannelProfileLiveBroadcasting,
        });
        engine.registerEventHandler({
          onJoinChannelSuccess: () => {
            console.log('🎉 Audience joined channel');
          },
          onUserJoined: (_, uid) => {
            console.log(`📡 Broadcaster joined with UID: ${uid}`);
            setRemoteUid(uid);
          },
        onError: (err:any) => {
          if(err===110 || err===(1052 as any)){
        dispatch(setAgoraToken(""));
            setToken(null)
            return 
          }
          console.log('rtc error',err);
        },
          onUserOffline: (_, uid) => {
            console.log(`❌ Broadcaster left: ${uid}`);
            setRemoteUid(null);
          },
        });
        engine.setClientRole(ClientRoleType.ClientRoleAudience);
        engine.enableVideo();
        engine.joinChannel(token ?? '', CHANNEL_NAME, user_uid, {
          clientRoleType: ClientRoleType.ClientRoleAudience,
        });
        console.log("audience ready to start previewing hosts");
      } catch (error) {
        console.error('Agora init error:', error);
        Alert.alert('Agora initialization failed');
      }
    };
  
    useEffect(() => {
      if(!agoraToken) generateAgoraToken();
      else{
        setToken(agoraToken);
      }
    }, [agoraToken]);
  
    useEffect(() => {
      if (token) initAgora();
      return () => {
        if (agoraEngine.current) {
          agoraEngine.current.leaveChannel();
          agoraEngine.current.release();
        }
      };
    }, [token]);
  
   
    useEffect(()=>{
      if (agoraEngine.current) {
        agoraEngine.current.muteLocalAudioStream(muted);
      }
    },[muted])



    useEffect(()=>{
      
    setIsLive(UID && CHANNEL_NAME ? true:false);
    },[UID,CHANNEL_NAME])
  return (
    <>
    <View style={isFullScreen ? styles.fullScreenContainer : styles.container}>
      {isLive && (
        <View style={styles.liveBadge}>
          <Text style={styles.liveText}>LIVE</Text>
        </View>
      )}

       {!UID||!CHANNEL_NAME ? <>
       <View

             style={[styles.video, isFullScreen ? styles.fullScreenContainer : styles.container, globStyle.flexItem, globStyle.alignCenter, globStyle.justifyCenter]}
    >
       <WaitingForHost text="No video stream available"/>
       </View>
       </>:remoteUid !== null ? (
        <RtcSurfaceView
          style={[styles.video, isFullScreen ? styles.fullScreenContainer : styles.container]}
          canvas={{ uid: remoteUid }}
          connection={{ channelId: CHANNEL_NAME }}
        />
      ) : (
        <View
          style={[styles.video, isFullScreen ? styles.fullScreenContainer : styles.container, globStyle.flexItem, globStyle.alignCenter, globStyle.justifyCenter]}
        >
         <WaitingForHost />
        </View>
      )}

      <TouchableOpacity
        style={styles.fullscreen}
        onPress={() => setIsFullScreen(!isFullScreen)}
      >
        <Ionicons
          name={isFullScreen ? "contract" : "expand"}
          size={20}
          color="#fff"
        />
      </TouchableOpacity>
      {isLive &&<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.justifyCenter,styles.mute,{gap:10}]}>

      <TouchableOpacity onPress={() => setMuted(!muted)}>
        <Ionicons name={muted ? "volume-mute" : "volume-high"} size={20} color="#fff" />
      </TouchableOpacity>
      
       <TouchableOpacity onPress={() =>{
      onCommentIconClick();
      }} >
        <AntDesign name={'message'} size={20} color="#fff" />
      </TouchableOpacity>


      </View>}


    </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
    backgroundColor: "#000",
    height: 200,
  },
  fullScreenContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#000",
    height: (height - statusBarHeight) - 19,
    zIndex: 999, // keep it above other components
  },
  liveBadge: {
    position: "absolute",
    top: 20,
    zIndex:999,
    right: 5,
    backgroundColor: "red",
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
   video: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    // backgroundColor: '#222',
  },
  liveText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  fullscreen: { position: "absolute", bottom: 10, left: 10, zIndex: 999 },
  mute: { position: "absolute", bottom: 10, right: 10, zIndex: 999 },

  waitingText: {
    color: '#ccc',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default LiveVideoCard;
