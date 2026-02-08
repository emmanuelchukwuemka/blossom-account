import { View, Text, StyleSheet, Platform, Alert, Linking, ViewStyle } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'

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
  } = require('../../../../utils/agora-web-fallback');
  
  createAgoraRtcEngine = webCreateAgoraRtcEngine;
  ChannelProfileType = webChannelProfileType;
  ClientRoleType = webClientRoleType;
  IRtcEngine = webIRtcEngine;
  RtcSurfaceView = webRtcSurfaceView;
}

import { PermissionsAndroid } from 'react-native';
import { Camera } from 'expo-camera';
import { requestRecordingPermissionsAsync } from 'expo-audio';
import { TrueViewLiveSession, TrueViewStream } from '../../types/trueview.types';
import useUser from '../../../../hooks/useUser';
import { getErrorMessage, parse, random } from '../../../../logics/date';
import { generateUniqueString } from '../../../../logics/lib';
import { bloomzon_live_stream } from '../../../bloomzon-live/types/bloomzonlive.types';
import { bloomzonlive_api } from '../../../../configs/api';
import { Colors } from '../../../../constants/Colors';
import { useLocalSearchParams } from 'expo-router';


const APP_ID = process.env.EXPO_PUBLIC_AGORA_APP_ID ?? ''; // Use env vars if set
export interface props{
    streamItem:TrueViewLiveSession,
    style:ViewStyle,
    isMuted:boolean,
    onAudincesChange:(audiences:(number|string)[])=>void,
    setJoined:(res:boolean)=>void
}
const TrueViewLiveMain: React.FC<props>= ({streamItem,isMuted,style,onAudincesChange,setJoined}) => {
const {user}=useUser();
const userToken=(user as any)?.token||"";
       const params=useLocalSearchParams();
            const { item } = params ? { item:parse(params.item) as any } : { item:undefined };
            
    const [CHANNEL_NAME, SET_CHANNEL_NAME] = useState<string>(streamItem?.channelName);
      
    
    const [hostHasJoined,setHostHasJoined]=useState<boolean>(false);
    
    
        const [token, setToken] = useState<string>();
        const [loading, setLoading] = useState<boolean>(false);
        const agoraEngine = useRef<IRtcEngine>(null);
        const [joined,setJoinged]=useState<boolean>(false);
      const [UID, setUID] = useState<number>(Number(user?.id||random(0,999))); 
        // ✅ Request Android permissions
        const requestPermissions = async () => {
          if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.requestMultiple([
              PermissionsAndroid.PERMISSIONS.CAMERA,
              PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
            ]);
            return (
              granted['android.permission.CAMERA'] === PermissionsAndroid.RESULTS.GRANTED &&
              granted['android.permission.RECORD_AUDIO'] === PermissionsAndroid.RESULTS.GRANTED
            );
          }
       else if (Platform.OS === 'ios') {
            const { status: cameraStatus } = await Camera.requestCameraPermissionsAsync();
            const { status: micStatus } = await requestRecordingPermissionsAsync();
        return (
          cameraStatus === 'granted' &&
          micStatus === 'granted'
        );
      }
      return false;
    };
    const [timeLeft,setTimeLeft]=useState<string>("");
 
    
    // save chanel id and useruid to the server
    const [error,setError]=useState<string>("");
    const [audience,setAudience]=useState<string[]>([]);
    
   useEffect(()=>{
onAudincesChange(audience)
   },[audience]);
    
    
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
       
        console.log("initing agora called.")
        // console.log("starting...")
        const permissionGranted = await requestPermissions();
        console.log({permissionGranted});
        if (!permissionGranted) {
    
          if (Platform.OS === 'ios') {
            Alert.alert(
              'Permission denied',
              'Please go to your iOS Settings > [app name] > Microphone and enable it.',
            [
              {
                text:"Cancel",
                onPress:()=>{
    
                }
              },
              {
                text:"Open settings",
                onPress:async ()=>{
                    Linking.openURL("app-settings:")
          .catch(() => {
            Alert.alert("Error", "Unable to open settings");
          });
                }
              }
            ]
            );
          } else {
            Alert.alert(
              'Permission denied',
              'Please go to your Android Settings > Apps & notifications > [app name] > Permissions > Microphone and enable it.',
               [
              {
                text:"Cancel",
                onPress:()=>{
    
                }
              },
              {
                text:"Open settings",
                onPress:async ()=>{
                   Linking.openSettings()
          .catch(() => {
            Alert.alert("Error", "Unable to open settings");
          });
                }
              }
            ]
            
            );
          }
          return;
        }
        try {
          console.log("creating new stream for true view host.")
          setJoinged(false);
          const engine = createAgoraRtcEngine(); 
          engine.initialize({
            appId: APP_ID,
            channelProfile: ChannelProfileType.ChannelProfileLiveBroadcasting,
          });
      
          agoraEngine.current = engine;
      // engine.muteLocalVideoStream(false);
          engine.registerEventHandler({
            onJoinChannelSuccess:async () => {
              console.log('✅Joined channel successfully ==> host');
              setJoinged(true);
              setJoined(true);
              console.log("engine video and audio enabled again");
             
    

            },
            onUserJoined: (_, remoteUid) => {
              console.log(`👤 Remote user joined: ${remoteUid} ==>host`);
              setAudience([...audience,remoteUid.toString()]);
              if(remoteUid===item.channelId){
                setHostHasJoined(true)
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
         engine.startPreview(); // Optional: shows local video before joining

          console.log("📹 Started preview and joined channel...");
        } catch (error) {
          console.error('Agora Init Error:', error);
          Alert.alert('Error initializing Agora');
        }
      }
        useEffect(()=>{
    if(item){
      console.log("item changed",item)
        //request to save token expected botht to run well.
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
          else{
            console.log({token,UID,CHANNEL_NAME,joined})
          }
      //  const intervalId= setInterval(()=>{///sometimes it fails to join channel keeps retry
// if(joined)return clearInterval(intervalId);
//  console.log("retrying to join ")
//           if (token && UID && CHANNEL_NAME && !joined)initAgora();
           
          // },5000);
          
// if(joined)clearInterval(intervalId);
          return () => {
            if (agoraEngine.current) {
          
              setError("");
              agoraEngine.current.leaveChannel();
              agoraEngine.current.release();
              console.log("user left stream")
            }
            // clearInterval(intervalId);
          }
        }, [token, UID, CHANNEL_NAME,joined]);
    
    
    
     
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
    
   useEffect(()=>{
       if(engine_ref?.current){
        if(isMuted){
          engine_ref.current.muteLocalVideoStream(true);
        }
        else{
          engine_ref.current.muteLocalVideoStream(false);
        }
       }
   },[isMuted,engine_ref])

  //  console.log({error,joined})
  return (
       <> {hostHasJoined && !error ? <RtcSurfaceView
                        style={[styles.container,style]}
                        canvas={{uid:streamItem?.channelId}}
                      /> : <View style={[styles.container,{
                        display:'flex',
                        alignItems:'center',
                        justifyContent:'center',
                        backgroundColor:"black"
                      },style]} ><Text style={{color:Colors.white}}>{error||"Waiting for host..."}</Text></View>}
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
export default TrueViewLiveMain