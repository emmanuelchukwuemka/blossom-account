import { FontAwesome5, SimpleLineIcons } from "@expo/vector-icons";
import { useAudioPlayer } from "expo-audio";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  PanResponder,
  Dimensions,
  Platform,
  Image,
  Vibration
} from "react-native";
import { avater } from "../../bloomzon-reels/screens/BloomzonReels";
import { transform } from "lodash";
import { height } from "../../../glob/style";
import AnimatedOpacityText from "../components/OpacityAnimatedText";
import CallDuration from "../components/CallDuration";
import { VoiceCall } from "../types/voicecall.types";
import { socket } from "../../bloomzon-live/hooks/useLiveComments";
import useUser from "../../../hooks/useUser";
import { useDispatch, useSelector } from "react-redux";
import { BloomzonTvAppState, setHasJoinedCallEmiter } from "../../bloomzon-tv/redux-store/bloomzon-tv.slice";
import { getErrorMessage } from "../../../logics/date";
import { bloomzonlive_api } from "../../../configs/api";
const { width } = Dimensions.get("window");

const iphone_ringtone= require('../assets/iphone-ringtone.mp3');
const android_ringtone=require("../assets/android-ringtone.mp3")

const IncomingCall: React.FC = ({  }) => {
  const [countdown, setCountdown] = useState(30);
  const {hasJoinedCallEmiter}=useSelector((root:{bloomzontv:BloomzonTvAppState})=>root.bloomzontv);

  const {user}=useUser();
  const slideX = useRef(new Animated.Value(-width)).current; // start off-screen
  const sliderAnim = useRef(new Animated.Value(0)).current;
const [visible,setVisible]=useState<boolean>(false);
const player = useAudioPlayer(Platform.OS==="ios" || false?iphone_ringtone:android_ringtone);
const [callAccepted,setCallAccepted]=useState<boolean>(false);
const [callEnded,setCallEnded]=useState<boolean>(false);
const [callObject,setCallObject]=useState<VoiceCall |null | undefined>();
const [callDuration,setCallDuration]=useState<number>(0);
const dispatch=useDispatch();
useEffect(()=>{
if(visible && !callAccepted && !callEnded){
    player.volume=1
    player.loop=true;
    player.play();
}
else{
    player.pause();
}
},[callAccepted,visible,callEnded]);
const [justFinished,setJustFinished]=useState<boolean>(false);
// useEffect(()=>{
// if(justFinished){
//  //have to wait 3 secs before recieve another call bcs sometimes the call repeat itself
// }
// },[justFinished]);
//listen for call
useEffect(() => {
  if (!user?.id) return;

  if (!hasJoinedCallEmiter) {
    socket.emit("JoinCalls");
    dispatch(setHasJoinedCallEmiter(true));
  }

  // 🔔 Listen for incoming calls
  const callHandler = (payload: any) => {
   
    if(payload && (payload?.uid===callObject?.uid || justFinished)){
if(justFinished){  
  setTimeout(()=>{
setJustFinished(()=>false);
  },3000)
  console.log("call request canceled",{justFinished})
}
 return 

    }
 
    setCallObject(payload);
    setVisible(true);
    initState();
  };
  socket.on("Call_" + user.id, callHandler);

  // 🔔 Listen for call end (always mounted)
  const endCallHandler = (payload: any) => {
    if (payload?.uid === callObject?.uid) {
      console.log("perfect : Call ended with payload", payload);
      handleClose();
setJustFinished(true);
    }
  };
  socket.on("EndCall_" + user.id, endCallHandler);

  // 🔴 Cleanup
  return () => {
    socket.off("Call_" + user.id, callHandler);
    socket.off("EndCall_" + user.id, endCallHandler);
  };
}, [user?.id, hasJoinedCallEmiter, callObject?.uid]);

useEffect(()=>{
if(callAccepted){
    const intervalId=setInterval(()=>{
setCallDuration((c)=>c+1);
    },1000);
    console.log("interval should count...")
    if(callEnded){
        clearInterval(intervalId);
        //update call status in the server
        handleClose();
    }
    return (()=>{
        clearInterval(intervalId);
    })
}
},[callEnded,callAccepted,justFinished])



const initState=()=>{
    setVisible(true);
    setCallEnded(false)
    setCountdown(30);
            setCallDuration(0)
    setCallAccepted(false);
          resetSlider();
}

  // Mount / Unmount animation
  useEffect(() => {
    if (visible) {
      Animated.timing(slideX, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideX, {
        toValue: -width,
        duration: 300,
        useNativeDriver: true,
      }).start(({ finished }) => {
      if(finished)setVisible(false);
      });
    }
  }, [visible]);

  // Countdown logic
  useEffect(() => {
    if (!visible) return;
    if (countdown === 0) {
      console.log("❌ Call declined (timeout)");
      handleClose();
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    if(callAccepted)clearTimeout(timer);
    return () => clearTimeout(timer);
  }, [countdown, visible,callAccepted]);

  // Drag gesture for slider
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, { dx: sliderAnim }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > 120) {
          console.log("✅ Call accepted");
        setCallAccepted(true);
        } else if (gesture.dx < -120) {
          console.log("❌ Call declined");
          
          handleClose();
        } else {
          resetSlider();
        }
      },
    })
  ).current;

  const resetSlider = () => {
    Animated.spring(sliderAnim, {
      toValue: 0,
      useNativeDriver: false,
    }).start();
  };

  const declineCall=async ()=>{
  try{

    const data={
         declined:true,
    callDeclinedAt:new Date().toISOString(),
    }
    const res=await bloomzonlive_api.put("/voicecall/"+callObject?.id,{
...data
    });
  console.log(res.data);
  socket.emit("EndCall",{...callObject,declined:true,callDeclinedAt:new Date().toISOString()})
    setCallEnded(true);
    setCallAccepted(false);
    setCallDuration(0);
    handleClose();
  }
  catch(err:any){
console.error(getErrorMessage(err));
  }
  finally{

  }
  }

  const endCall=async ()=>{
  try{
if(!CallDuration)return declineCall();
    const data={
         declined:false,
    callDeclinedAt:null,
  callFinishedAt:new Date().toISOString(),
  callTotalTimeInSecs:CallDuration
    }
    const res=await bloomzonlive_api.put("/voicecall/"+callObject?.id,{
...data
    });
  console.log(res.data);
  socket.emit("EndCall",{...callObject,...data})
    setCallEnded(true);
    setCallAccepted(false);
    setCallDuration(0);
    handleClose();
  }
  catch(err:any){
console.error(getErrorMessage(err));
  }
  finally{

  }
  }

  const acceptCall=async ()=>{
  try{
if(!CallDuration)return declineCall();
    const data={
    callStartedAt:new Date().toISOString(),
    } as VoiceCall
    const res=await bloomzonlive_api.put("/voicecall/"+callObject?.id,{
...data
    });
  console.log(res.data);
  socket.emit("AcceptCall",{...callObject,...data})
 setCallAccepted(true);
//  setVisible(false);
  }
  catch(err:any){
console.error(getErrorMessage(err));
  }
  finally{

  }
  }
  const handleClose = () => {
      Vibration.vibrate(1000);
    Animated.timing(slideX, {
      toValue: -width,
      duration: 300,
      useNativeDriver: true,
    }).start(({ finished }) => {
   if(finished) setVisible(false);
setCallObject(null)
    });
  };
  if (!visible) return null;

  return (
    <Animated.View style={[styles.overlay, { transform: [{ translateX: slideX }] }]}>


<View style={{marginTop:-(height*0.4)}}>
    <View style={{display:"flex",justifyContent:"center",flexDirection:"row",padding:10}}>
    {/* <FontAwesome5 name="user" size={70} /> */}
    <Image source={{uri:callObject?.callerProfilePicture ||avater}} style={{width:100,height:100,borderRadius:50,backgroundColor:"white"}}/>
</View>
      <Text style={styles.title}>{callObject?.callerName}</Text>
      {callAccepted ? <CallDuration  sec={callDuration}/>:<AnimatedOpacityText text={"Incomming Call"}/>}
      </View>
      {/* <Text style={styles.timer}>{countdown}s</Text> */}

      {/* Buttons */}
      <View style={styles.bottomSection}>

      {!callAccepted && <View style={styles.buttons}>
        <View style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: "red",transform:[{rotate:"40deg"}]}]}
          onPress={() => {
         declineCall();
          }}
        >
   <SimpleLineIcons name="call-end" color={`#fff`} size={30}/>
        </TouchableOpacity>
          <Text style={styles.btnText}>Declined</Text>

        </View>
        <View style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: "green" ,transform:[{rotate:"40deg"}]}]}
          onPress={() => {
   acceptCall()
          }}
        >
   <SimpleLineIcons name="call-end" color={`#fff`} size={30}/>

        </TouchableOpacity>
          <Text style={styles.btnText}>Accept</Text>

        </View>
      </View>}

      {/* Slider */}
     {callAccepted ? <TouchableOpacity style={[styles.endCall]} onPress={()=>{
      endCall()
     }}>
        <Text style={[styles.sliderText,{color:"white"}]}>End Call   
        </Text>
       
      </TouchableOpacity>:<View style={styles.sliderContainer}>
        <Text style={styles.sliderText}>Slide to answer</Text>
        <Animated.View
          style={[styles.slider, { transform: [{ translateX: sliderAnim }] }]}
          {...panResponder.panHandlers}
        >
          <SimpleLineIcons name="call-in" color={`#00aa11`} size={30}/>
        </Animated.View>
      </View>}
      </View>

    </Animated.View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "#0b2546ff",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  title: { fontSize: 26, fontWeight: "600", color: "white", marginBottom: 10 },
  bottomSection:{
    position:"absolute",
    bottom:"10%"
  },
  subtitle:{
fontSize: 18, fontWeight: "600", color: "white", marginBottom: 10 
  },
  timer: { fontSize: 18, color: "white", marginBottom: 40 },
  buttons: { flexDirection: "row", marginBottom: 50,width:width*0.8 ,justifyContent:"space-between"},
  btn: { padding: 20, marginHorizontal: 20, borderRadius: 50 },
  btnText: { color: "white", fontSize: 18 },
  sliderContainer: {
    width: "100%",
    height: 60,
    backgroundColor: "#1E3D72",
    borderRadius: 30,
    display:"flex",
    justifyContent: "center",
    overflow: "hidden",
  },
  endCall: {
    width: "100%",
    height: 60,
    backgroundColor: "#e25361ff",
    borderRadius: 30,
    display:"flex",
    justifyContent: "center",
    flexDirection:"row",
    overflow: "hidden",
  },
  sliderText: { color: "white", position: "absolute", alignSelf: "center", fontSize: 16 },
  slider: {
    width: 60,
    height: 60,
    backgroundColor: "white",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  phone: { fontSize: 22, color: "white" },
});

export default IncomingCall;
