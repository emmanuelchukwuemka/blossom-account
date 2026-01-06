import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { View, StyleSheet, ActivityIndicator, Platform, PermissionsAndroid, Alert, Linking, Text } from "react-native";
import Video from "react-native-video";
import { BidShow } from "../types/types";
import useUser from "../../../hooks/useUser";
import { bidShows } from "../assets/demo-data";
import { getErrorMessage, parse, random } from "../../../logics/date";

import createAgoraRtcEngine, { ChannelProfileType, ClientRoleType, IRtcEngine, RtcSurfaceView } from 'react-native-agora';
import { Camera } from "expo-camera";
import { requestRecordingPermissionsAsync } from 'expo-audio';
import { bloomzonlive_api } from "../../../configs/api";
import { useFocusEffect } from "expo-router";
interface Props {
 bidShow:BidShow
onAudincesChange:(audiences:(number|string)[])=>void,
isMuted:boolean
}
const APP_ID = process.env.EXPO_PUBLIC_AGORA_APP_ID ?? ''; // Use env vars if set
const LiveVideoSelling: React.FC<Props> = ({
   bidShow,
   onAudincesChange,
   isMuted
}) => {
//login here for video or 


const {user}=useUser();
// const userToken=(user as any)?.token||"";
    
    const CHANNEL_NAME = useMemo(() => parse(bidShow.moreOptions).channelName,[bidShow])
      
    const CHANNEL_UID=useMemo(()=>parse(bidShow.moreOptions).channelID,[bidShow])
      
    
    const [hostHasJoined,setHostHasJoined]=useState<boolean>(false);
    
    
    //   const navigate=useNavigation()
        const [token, setToken] = useState<string>();
        const [loading, setLoading] = useState<boolean>(false);
        const agoraEngine = useRef<IRtcEngine>(null);
        const [joined,setJoined]=useState<boolean>(false);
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
            console.log("generating.... agora token");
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
          setJoined(false);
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
         
              setJoined(true);
              console.log("engine video and audio enabled again");
             
    

            },
            onUserJoined: (_, remoteUid) => {
              console.log(`👤 Remote user joined: ${remoteUid} ==>host`);
              setAudience([...audience,remoteUid.toString()]);
              if(remoteUid===CHANNEL_UID){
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
    if(UID && CHANNEL_NAME){
    
        // 🔁 Generate token on mount
        generateAgoraToken();
    }
        },[UID, CHANNEL_NAME])
        // 🔁 Initialize Agora once token uid and chanel is available
        useEffect(() => {// this will only run when save info is successful
          if (token && UID && CHANNEL_NAME && !joined)initAgora();
          else{
            console.log('cannot re initialized preview',{token,UID,CHANNEL_NAME,joined})
          }
      //  const intervalId= setInterval(()=>{///sometimes it fails to join channel keeps retry
// if(joined)return clearInterval(intervalId);
//  console.log("retrying to join ")
//           if (token && UID && CHANNEL_NAME && !joined)initAgora();
           
          // },5000);
          
// if(joined)clearInterval(intervalId);
     
        }, [token, UID, CHANNEL_NAME,joined]);
    
    
    useFocusEffect(useCallback(()=>{

           return () => {
            if (agoraEngine.current) {
          
              setError("");
              agoraEngine.current.leaveChannel();
              agoraEngine.current.release();
              console.log("user left stream")
            }
            // clearInterval(intervalId);
          }
    },[]))
     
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







  if (!joined)
    return (
      <View style={[styles.box,{ display:"flex",justifyContent: "center", alignItems: "center",borderWidth:3,borderColor:"#706d6dff" }]}>
        <Text style={{fontWeight:"bold",fontSize:12}}>Waiting...</Text>
      </View>
    );
//even if host has not join render the rtc surface to wait for user
  return (
    <View style={styles.box}>
     {joined && !error && UID? <RtcSurfaceView
                             style={{width:"100%",height:"100%"}}
                             canvas={{uid:UID}}
                           /> : <View
        style={{ width: "100%", height: "100%", borderRadius: 12 }}
      />}
    </View>
  );
};

export default LiveVideoSelling;

const styles = StyleSheet.create({
  box: {
    width: 100,
    height: 130,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.1)",
  },
});
