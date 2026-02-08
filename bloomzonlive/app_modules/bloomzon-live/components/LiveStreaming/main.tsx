import { View, Text, StyleSheet, Platform, Alert, Linking } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'

// Conditional imports for web compatibility
let createAgoraRtcEngine: any;
let ChannelProfileType: any;
let ClientRoleType: any;
let IRtcEngine: any;
let RtcSurfaceView: any;

// Initialize with web fallback by default
const { 
  createAgoraRtcEngine: webCreateAgoraRtcEngine,
  ChannelProfileType: webChannelProfileType,
  ClientRoleType: webClientRoleType,
  IRtcEngine: webIRtcEngine,
  RtcSurfaceView: webRtcSurfaceView 
} = require('../../../../utils/agora-web-fallback');

createAgoraRtcEngine = webCreateAgoraRtcEngine;
ChannelProfileType = webChannelProfileType;
ClientRoleType = webClientRoleType;
IRtcEngine = webIRtcEngine;
RtcSurfaceView = webRtcSurfaceView;

// Only try to load native Agora SDK on non-web platforms
if (Platform.OS !== 'web') {
  try {
    const agoraModule = require('react-native-agora');
    if (agoraModule && typeof agoraModule.createAgoraRtcEngine === 'function') {
      createAgoraRtcEngine = agoraModule.createAgoraRtcEngine;
      ChannelProfileType = agoraModule.ChannelProfileType;
      ClientRoleType = agoraModule.ClientRoleType;
      IRtcEngine = agoraModule.IRtcEngine;
      RtcSurfaceView = agoraModule.RtcSurfaceView;
      console.log('Agora SDK loaded successfully for native platform');
    }
  } catch (error) {
    console.warn('Agora SDK not available on this platform:', error);
    // Keep using web fallback
  }
}

import { PermissionsAndroid } from 'react-native';
import { Camera } from 'expo-camera';
import { requestRecordingPermissionsAsync } from 'expo-audio';

import { bloomzon_live_stream } from '../../types/bloomzonlive.types';
import useUser from '../../../../hooks/useUser';
import { getErrorMessage, parse } from '../../../../logics/date';
import { generateUniqueString } from '../../../../logics/lib';
import { bloomzonlive_api } from '../../../../configs/api';
import { Colors } from '../../../../constants/Colors';
import { useLocalSearchParams } from 'expo-router';

const APP_ID = process.env.EXPO_PUBLIC_AGORA_APP_ID ?? ''; // Use env vars if set
export interface props{
    streamItem:bloomzon_live_stream,
    setStreamItem:(item:bloomzon_live_stream|null)=>void
    onFinished:()=>void,
    isMuted:boolean,
    onAudincesChange:(audiences:(number|string)[])=>void,
    setJoined:(res:boolean)=>void
}
const LiveStreaming: React.FC<props>= ({streamItem,onFinished,isMuted,setStreamItem,onAudincesChange,setJoined}) => {

      const {user}=useUser();
      const userToken=(user as any)?.token
      const params=useLocalSearchParams()
        const {  item } = parse(params?.item||{})
    
    const [CHANNEL_NAME, SET_CHANNEL_NAME] = useState<string>();
      
    
      const [hostUid,setHostUid]=useState<number>()    
    
        const [token, setToken] = useState<string>();
        const [loading, setLoading] = useState<boolean>(false);
        const agoraEngine = useRef<IRtcEngine>(null);
        const [joined,setJoinged]=useState<boolean>(false);
      const [UID, setUID] = useState<number>(2); 
        // ✅ Request Android permissions
      
    const [timeLeft,setTimeLeft]=useState<string>("");
 
    
    // save chanel id and useruid to the server
    const [error,setError]=useState<string>("");
    const [audience,setAudience]=useState<string[]>([]);
    
   useEffect(()=>{
onAudincesChange(audience)
   },[audience]);
    const saveChannelInfoToServer = async (stream:bloomzon_live_stream) => {
        stream.moreOptions=parse(stream.moreOptions as any||"{}");
      if(stream?.moreOptions?.channelId && stream?.moreOptions?.channelName){
        const CHANNEL_NAME=stream.moreOptions?.channelName
        const UID=stream?.moreOptions?.channelId
        setUID(Number(UID));
        SET_CHANNEL_NAME(CHANNEL_NAME as string);
        //return if details already exist
        return;
      }
      setError("");
      const CHANNEL_NAME="channel-"+generateUniqueString(10)
      const UID=Math.floor(Math.random() * 999999);
    console.log({CHANNEL_NAME,UID});

      try {
        const data:bloomzon_live_stream|any={
            moreOptions:JSON.stringify({
        channelName: CHANNEL_NAME,
        channelId: UID
            })
        }
       const _= await bloomzonlive_api.put(`/live/edit/${stream?.id||""}`, data,{
        headers:{
          Authorization: `Bearer ${userToken}`,
        }
       });
       console.log("Channel info saved:", _.data);
       setStreamItem({...streamItem,moreOptions:parse(data.moreOptions)})
      } catch (error) {
        setError(getErrorMessage(error));
        console.error('Error saving channel info:', error);
      }
    }
    
        // ✅ Generate token from backend
        const generateAgoraToken = async () => {
          try {
            setLoading(true);
            const res = await bloomzonlive_api.post(`/get-agora-token/`, {
              channelName: CHANNEL_NAME,
              uid: UID,
              role: 'audience',
            })
            const data = await res.data;
            setToken(data.token);
            // Optionally store token
            // await SecureStore.setItemAsync('agora-token', data.token);
          } catch (error) {
             console.error('Error fetching token:', error);
            setError(getErrorMessage(error));
          } finally {
            setLoading(false);
          }
        }
    
    const engine_ref=useRef<any>(null);
      const initAgora = async () => {
      setError("");
        if(!CHANNEL_NAME || !UID || !token) {
          Alert.alert('Missing parameters');
          return;
        }
        setError("")
        // console.log("starting...")
       
        try {
          console.log("creating new stream for host.")
          setJoinged(false);
          const engine = createAgoraRtcEngine(); 
          engine.initialize({
            appId: APP_ID,
            channelProfile: ChannelProfileType.ChannelProfileLiveBroadcasting,
          });
      
          agoraEngine.current = engine;
          engine.registerEventHandler({
            onJoinChannelSuccess:async () => {
              console.log('✅ Audience Joined channel successfully ');
              setJoinged(true);
              setJoined(true);
              console.log("engine video and audio enabled again");
         
          

            },
            onUserJoined: (_, remoteUid) => {
              console.log(`👤 Remote user joined: ${remoteUid} ==>host`);
              setAudience([...audience,remoteUid.toString()]);
              if(remoteUid===UID){
                setHostUid(remoteUid);
              }
            },
            onError: (error) => {
              console.info(JSON.stringify(error));
              // setError(getErrorMessage(error));
            },
            onUserOffline: (_, remoteUid) => {
              console.log(`❌ User left: ${remoteUid} ==>host `);
              setAudience([...audience.filter((e)=>e!=remoteUid.toString())]);
            },
          });
           engine.setClientRole(ClientRoleType.ClientRoleAudience,{
            // audienceLatencyLevel:
          });
           engine.enableVideo();
         engine.enableAudio();
           engine.joinChannel(token ?? '', CHANNEL_NAME, UID, {
            clientRoleType: ClientRoleType.ClientRoleAudience,
          });
          engine_ref.current=engine
        } catch (error) {
          console.error('Agora Init Error:', error);
          Alert.alert('Error initializing Agora');
        }
      }
        useEffect(()=>{
    if(item){
        //request to save token expected botht to run well.
        saveChannelInfoToServer(item);
      }
        },[item]);
    
    
        useEffect(()=>{
    if(UID && CHANNEL_NAME){
    
        // 🔁 Generate token on mount
        generateAgoraToken();
    }
        },[UID, CHANNEL_NAME])
        // 🔁 Initialize Agora once token uid and chanel is available
        useEffect(() => {// this will only run when save info is successful
          if (token && UID && CHANNEL_NAME && !joined)initAgora();
           
          
          return () => {
            if (agoraEngine.current) {
            console.log("save video and update");
         
              setError("");
              agoraEngine.current.leaveChannel();
              agoraEngine.current.release();
            }
          }
        }, [token, UID, CHANNEL_NAME]);
    
    
    
     
    useEffect(()=>{
      if(engine_ref.current){
    if(isMuted){
      engine_ref.current.muteLocalAudioStream(true);
    }
    else{
      engine_ref.current.muteLocalAudioStream(false);
    }
      }
    },[isMuted,engine_ref]);
    
 

  return (
       <> {joined && !error && hostUid? <RtcSurfaceView
                        style={[styles.container]}
                        canvas={{uid:UID}}
                      /> : <View style={[styles.container,{
                        display:'flex',
                        alignItems:'center',
                        justifyContent:'center',
                        backgroundColor:"black"
                      }]} ><Text style={{color:Colors.white}}>{error||"Waiting for host..."}</Text></View>}
                      </>
        
  )
}
const styles=StyleSheet.create({
    container:{
        width:"100%",
        backgroundColor:"#111",
        height:"100%"
    }
})
export default LiveStreaming