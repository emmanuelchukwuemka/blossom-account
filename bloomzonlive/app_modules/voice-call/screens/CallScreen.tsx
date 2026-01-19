import { Feather, FontAwesome5, SimpleLineIcons } from "@expo/vector-icons";
import { useAudioPlayer } from "expo-audio";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  Pressable,
  Vibration,
  Alert,
} from "react-native";
import { avater } from "../../bloomzon-reels/screens/BloomzonReels";
import { transform } from "lodash";
import { height } from "../../../glob/style";
import AnimatedOpacityText from "../components/OpacityAnimatedText";
import CallDuration from "../components/CallDuration";
import useUser from "../../../hooks/useUser";
import { socket } from "../../bloomzon-live/hooks/useLiveComments";
import { VoiceCall } from "../types/voicecall.types";
import { generateUniqueString } from "../../../logics/lib";
import { getErrorMessage, parse } from "../../../logics/date";
import { bloomzonlive_api } from "../../../configs/api";
import { useDispatch, useSelector } from "react-redux";
import { BloomzonTvAppState, setHasJoinedCallEmiter } from "../../bloomzon-tv/redux-store/bloomzon-tv.slice";
import Communication from "./Communication";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { router } from "expo-router";
// import ringing from "../assets/ringing.mp3";
const { width } = Dimensions.get("window");

const ringing= require('../assets/ringing.mp3');
const CallScreen: React.FC = ({  }) => {
    const {user,token}=useUser();
const player=useAudioPlayer(ringing);
  const {hasJoinedCallEmiter}=useSelector((root:{bloomzontv:BloomzonTvAppState})=>root.bloomzontv);
const dispatch=useDispatch();
const [enableLoudSpeaker,setEnableLoudSpeaker]=useState<boolean>(false);
const params=useLocalSearchParams();
  const call_data=useMemo(()=>(parse(parse(params).call_data) as  {receiverName:string,
  receiverProfilePicture:string,
    receiverId:string
  }),[])


  const [callObject, setCallObject] = useState<VoiceCall | any>({
    id:0,
    uid:generateUniqueString(16),
    channelName:generateUniqueString(5),
    token:'',
    callerName:user?.first_name,
    callerProfilePicture:user?.picture||avater,
    callerId:user?.id?.toString(),
    receiverName:call_data?.receiverName,
    receiverProfilePicture:call_data?.receiverProfilePicture,
    receiverId:call_data?.receiverId?.toString(),
    // createdAt:'',
    // updatedAt:'',
    // callStartedAt:'',
    // callFinishedAt:'',
    // callTotalTimeInSecs:0,
    // declined:false,
    // callDeclinedAt:'',
  });//callObject:
  const [countdown, setCountdown] = useState(30);
const [callAccepted,setCallAccepted]=useState<boolean>(false);
const [callEnded,setCallEnded]=useState<boolean>(false);
const [callDuration,setCallDuration]=useState<number>(0);
const [joined,setJoined]=useState<boolean>(false);




useEffect(()=>{
if(call_data.receiverName&&call_data.receiverId){
  console.log("calling user",call_data)

  setCallObject(()=>({
     id:0,
    uid:generateUniqueString(16),
    channelName:generateUniqueString(5),
    token:'',
    callerName:user?.first_name,
    callerProfilePicture:user?.picture||avater,
    callerId:user?.id?.toString(),
    receiverName:call_data?.receiverName,
    receiverProfilePicture:call_data?.receiverProfilePicture,
    receiverId:call_data?.receiverId?.toString(),
  })
  )
}
else{
  console.log("failed to initialized call",call_data,call_data.receiverId,call_data.receiverName)
}
},[call_data]);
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
},[callEnded,callAccepted])


useEffect(()=>{
//listen to call answer
// socket.emit("JoinCalls");
 if(!hasJoinedCallEmiter){
     socket.emit("JoinCalls");
     dispatch(setHasJoinedCallEmiter(true))
   }
socket.on("CallAccepted_"+user?.id, (payload:any) => {
    console.log("call accepted",payload);
    if((payload as VoiceCall).callStartedAt){
      console.log("caller end says. : accepted start connecting ");
      setCallAccepted(true);
      player.pause();
      setCallObject({...callObject,...payload});
      // console.log("call accepted confirmed by caller successfully.")
    }
})
  const endCallHandler = (payload: any) => {
    if (payload?.declined) {
      Alert.alert("Call was declined");
      try{
      router.back()
      }
      catch(err){
          console.log(getErrorMessage(err))
      }
    }
  }
  socket.on("EndCall_" +callObject.receiverId, endCallHandler);

player.volume=1
player.loop=true;
player.play();
return ()=>{
    if(callObject){
        socket.emit("EndCall",{...callObject,shouldEndCall:true});
    }
   
    if (player && typeof player.pause === "function") {
      try {
        player.pause();
      } catch (err) {
        console.warn("Player pause error:", err);
      }
    }

}
},[]);

const sendCallRequest=async ()=>{
    try{
const res=await bloomzonlive_api.post("/voicecall/",callObject,{
    headers:{
        Authorization:"Bearer "+token
    }
})
    }
    catch(err:any){

        router.back();

        Alert.alert("Error","Failed to initialize call please try again");

        console.log(getErrorMessage(err))
    }
}
const initState=()=>{
    setCallEnded(false)
    setCountdown(30);
            setCallDuration(0)
    setCallAccepted(false);
    //signal the person via web sockets from the server 
    sendCallRequest();
}

useFocusEffect(useCallback(()=>{//initializing
    if(callObject.reververName && callObject.receiverId)initState();
    else{
      // console.log("could not find right details",callObject);
    }
},[callObject]))
  // Mount / Unmount animation


  
  // Countdown logic
  useEffect(() => {
  
    if (countdown === 0) {
      console.log("❌ Call declined (timeout)");
      setTimeout(()=>{
      handleClose();
      },2000)
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    if(callAccepted)clearTimeout(timer);
    return () => clearTimeout(timer);
  }, [countdown,callAccepted]);

  // Drag gesture for slider
 


  const declineCall=async ()=>{
    console.log("send decline request to the server update the call logs");
    setCallEnded(true);
    setCallAccepted(false);
    setCallDuration(0);
    handleClose();
  }

  const handleClose = () => {
    socket.emit("EndCall")
  
    router.back();

  Vibration.vibrate(1000);
  initState();//return to init state
  };

  return (
    <View style={[styles.overlay]}>
<View style={{marginTop:-(height*0.4)}}>
    <View style={{display:"flex",justifyContent:"center",flexDirection:"row",padding:10}}>
    {/* <FontAwesome5 name="user" size={70} /> */}
    <Image source={{uri:avater}} style={{width:100,height:100,borderRadius:50,backgroundColor:"white"}}/>
</View>
      <Text style={styles.title}>{call_data?.receiverName}</Text>
      {callAccepted ? <CallDuration  sec={callDuration}/>:<AnimatedOpacityText text={countdown <= 1  ? "No answer": "Calling..."}/>}
      </View>
      {/* <Text style={styles.timer}>{countdown}s</Text> */}

      {/* Buttons */}
      <View style={styles.bottomSection}>

      {!callAccepted && <View style={styles.buttons}>
        <View style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: "red"}]}
          onPress={() => {
         declineCall();
          }}
        >
   <SimpleLineIcons name="call-end" color={`#fff`} size={30}/>
        </TouchableOpacity>
          <Text style={styles.btnText}>End</Text>

        </View>


        <View style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: enableLoudSpeaker ? "#ffffffff":"#6e6e7bff"}]}
          onPress={() => {
            setEnableLoudSpeaker(!enableLoudSpeaker);
          }}
        >
   <Feather name="volume-2" color={enableLoudSpeaker ? "#000":`#fff`} size={30}/>
        </TouchableOpacity>
          <Text style={styles.btnText}>{"Speaker"}</Text>

        </View>
      </View>}
{callAccepted && <Communication loudSpeaker={enableLoudSpeaker} joined={joined} setJoined={setJoined} item={callObject}/>}
      {/* Slider */}
     {callAccepted && <TouchableOpacity style={[styles.endCall]} onPress={()=>{
        setCallEnded(true)
     }}>
        <Text style={[styles.sliderText,{color:"white"}]}>End Call   
        </Text>
       
      </TouchableOpacity>}
      </View>

    </View>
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

export default CallScreen;
