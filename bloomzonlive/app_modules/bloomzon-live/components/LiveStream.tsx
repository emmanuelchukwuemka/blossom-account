import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { View, Text, Image, TouchableOpacity, TextInput, StyleSheet, ScrollView, Alert, ToastAndroid, Platform, Pressable, ActivityIndicator } from "react-native";
import { Ionicons, Feather, AntDesign, Fontisto, Octicons } from "@expo/vector-icons";

// import { Video } from "expo-av";
import { FlatList } from "react-native";
import { Animated } from "react-native";
import { Share } from "react-native";
import Slider from "@react-native-community/slider";
import { createVideoPlayer, VideoView } from "expo-video";import { Bloomzon_live_comments, bloomzon_live_stream } from "../types/bloomzonlive.types";
import useLiveComments from "../hooks/useLiveComments";
import useUser from "../../../hooks/useUser";
import { bloomzonlive_api } from "../../../configs/api";
import { getErrorMessage, parse } from "../../../logics/date";
import { Product } from "../../types/product.interface";
import { bloomzonSellerAppApi } from "../../../configs/sellerAppApi";
import { avater } from "../../bloomzon-reels/screens/BloomzonReels";
import { useAdminSettings } from "../../../hooks/useAdminSettings";
import { Colors } from "../../../constants/Colors";
import globStyle, { height } from "../../../glob/style";
import LiveHeader from "./LiveHeader";
import Skeleton from "../../../utils/skeleton";
import { formatSecondsToMMSS } from "../../../logics/lib";
import PostCommentModal from "./postCommentModal";
import ProductsRenderOnModal from "./ProductsRederOnModal";
import Video from "react-native-video";
import { router, useLocalSearchParams } from "expo-router";
import { CommonUser } from "bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice";

// Conditional import for LiveStreaming component - will be set inside the component
let LiveStreaming: any = null;

export const SampleVideoUrl="https://www.w3schools.com/html/mov_bbb.mp4";
const LiveStream = ({ navigation }:any) => {
const [loading,setLoading]=useState<boolean>(true);

const [streamItem,setStreamItem]=useState<bloomzon_live_stream|null>(null);
const [fetchingItemError,setFetchingItemError]=useState<string>("");
const [playing,setPlaying]=useState<boolean>(false);
const [muted,setMuted]=useState<boolean>(false);
const {user}=useUser();
const [comments,setComments]=useState<Bloomzon_live_comments[]>([]);
const {start,setId}=useLiveComments(streamItem?.id||"",setComments)//this create realtime connection to our server
const token=(user as any)?.token||""
const [totalAudience,setTotalAudience]=useState<number>(0);
const [joined,setJoined]=useState<boolean>(false);
const fetchStreamItem=async (id:string)=>{
  try{
setLoading(true);
const res=await bloomzonlive_api.get("/live/"+id+"/stream",{
  headers:{
    Authorization: `Bearer ${token}`
  }
});
console.log(res.data);
    setStreamItem(null);
  }
  catch(err:any){
    setFetchingItemError(getErrorMessage(err));
  }
  finally{
setLoading(false)
  }
}
const params=useLocalSearchParams()
  const { id, item } = parse(params);
// console.log({item,id});
  useEffect(() => {
    if (id || item) {
      if (item) {
        const parsedItem = typeof item === "string" ? JSON.parse(item) : item;
        setLoading(false);
        fetchProductDetails(parsedItem);
        setStreamItem(parsedItem);
      } else if (id) {
        fetchStreamItem(id as any);
      }
    }
  }, [id, item]);


useEffect(()=>{
if(streamItem){
   checkIfLiked();  
   getLikes();
   if(streamItem.videoUrl){// if video url means video is recorded and store else is initialized streaming
   const ref=createVideoPlayer({uri:streamItem?.videoUrl})
   playerRef.current=ref;
   }
}
},[streamItem,user]);

const [postCommentModal,setPostCommentModal]=useState<boolean>(false);
const [products,setProducts]=useState<Product[]>([]);
const [productError,setProductError]=useState<string>("");
const [loadingProduct,setLoadingProduct]=useState<boolean>(false);
const [liked,setLiked]=useState<boolean>(false);


const [likedIncluded,setLikedIncluded]=useState<boolean>();
const checkIfLiked=async ()=>{
  try{
const res=await bloomzonSellerAppApi.post("/api/v1/reels/check-like/"+streamItem?.id,{
  reelId:streamItem?.id.toString(),
  userId:user?.id.toString()
},{
  headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}` 
  }
})
setLiked(res?.data?.isLiked ? true:false);
setLikedIncluded(true);
  }
  catch(err:any){
    console.log('like check error',err)
  }
}


const fetchProductDetails=async (streamItem:bloomzon_live_stream)=>{
try{
setProductError("")
setLoadingProduct(true)
console.log('fetching products...',streamItem.productIds);
const res=await bloomzonlive_api.get("/product-ids/"+JSON.stringify(parse(streamItem?.productIds||"[]")),{
headers:{
  Authorization: `Bearer ${token}`,
}
})
// console.log(res.data.data.length);
if(res.data.data)setProducts(res.data.data);
else setProductError("Product not found");
}
catch(err:any){
  console.log(err);
setProductError(getErrorMessage(err));
}
finally{
setLoadingProduct(false);
}
}


const  [liking,setLiking]=useState<boolean>(false);
const [likes,setLikes]=useState<any>([]);
const getLikes=async ()=>{
  try{
const res=await bloomzonSellerAppApi.get("/api/v1/reels/likes/"+streamItem?.id.toString(),{
  headers:{
    Authorization:"Bearer "+token
  }
});
// console.log(res.data);
if(Array.isArray(res.data))setLikes(res.data);
  }
  catch(err:any){
console.log(err);
  }
}
const toggleLike=useCallback(async ()=>{
  try{
    setLiking(true);
    if(liked){
const res=await bloomzonSellerAppApi.post("/api/v1/reels/unlike/"+streamItem?.id.toString(),{
  reelId:streamItem?.id.toString(),
  userId:user?.id.toString()||""
},{
  headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}` 
  }
});
//if success
console.log(res.data);
setLikedIncluded(false);
setLiked(false);
    }
    else{
      const res=await bloomzonSellerAppApi.post("/api/v1/reels/like/"+streamItem?.id?.toString(),{
  reelId:streamItem?.id.toString(),
  userId:user?.id.toString()||""
},{
        headers:{
          "Content-Type":"application/json",
          "Authorization":`Bearer ${token}` 
        }
      });
setLikedIncluded(true);
      setLiked(true);
    }
  }
  catch(err:any){
    console.log('like reel error',err)
    Alert.alert("Could not like",getErrorMessage(err));
  }
  finally{
    setLiking(false);
  }
},[user,streamItem]);


const handleCommentSubmit=async (text:string)=>{
  try{
const data={
    userId: user?.id,
  parentId: streamItem?.id,
  profilePicture: (user as any)?.picture || avater,
  username:((user as CommonUser).first_name+" "+(user as CommonUser).last_name) ||  ((user as any)?.name|| "Unknown"),
  content:text,
  isStreamer:true,
  // replyId:0,
  likes: [],
}
const res=await bloomzonlive_api.post("/comments/",{
  ...data
},{
  headers:{
    "Authorization":"Bearer "+token
  }
});
console.log(res.data);
if(Platform.OS==="android")ToastAndroid.show("Comment posted successfully",ToastAndroid.SHORT);
else{
  // Alert.alert("Success",'Comment posted successfully.');

}
  }
  catch(err:any){
    console.log(err.response.data);
Alert.alert("Error",getErrorMessage(err));
  }
  finally{

  }
}

const sortedComments = useMemo(() => {
  if (!comments) return [];

  return [...comments].sort(
    (a: Bloomzon_live_comments, b: Bloomzon_live_comments) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}, [comments]);
const [showComments,setShowComments]=useState<boolean>(false);
const animatedHeight = useRef(new Animated.Value(0)).current;
const [showProductsModal,setShowProductsModal]=useState<boolean>(false);

// Dynamic import for LiveStreaming component
useEffect(() => {
  if (Platform.OS !== 'web' && !LiveStreaming) {
    try {
      const LiveStreamingModule = require("./LiveStreaming/main");
      LiveStreaming = LiveStreamingModule.default;
    } catch (error) {
      console.warn('LiveStreaming component not available:', error);
    }
  }
}, []);

  useEffect(() => {
    Animated.timing(animatedHeight, {
      toValue: showComments ? 250 : 26, // adjust 250 to your desired max height
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [showComments]);


   const handleShare = async () => {
    try {
      const result = await Share.share({
        message: "Checkout Bloomzon Live Stream ",
        url: "https://bloomzon.com/live/stream/"+streamItem?.id, // iOS prefers `url`
        title: streamItem?.title || "Bloomzon Live Stream", // Android uses this as the share title
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log("Shared with activity type:", result.activityType);
        } else {
          console.log("Shared successfully!");
        }
      } else if (result.action === Share.dismissedAction) {
        console.log("Share dismissed");
      }
    } catch (error: any) {
      console.error("Error sharing:", error.message);
    }
  }
//video handlers
const [duration,setDuration]=useState<number>(0);
const [progress,setProgress]=useState<number>(0);
  const playerRef = useRef<ReturnType<typeof createVideoPlayer> | null>(null);
const [status,setStatus]=useState<string>("idle");
const [loadingPlayer,setLoadingPlayer]=useState<boolean>(false);
const {adminSettings,getSettings}=useAdminSettings();

const onLoad = (meta: any) => {
    setDuration(meta.duration);
    setStatus("readyToPlay");
    setLoadingPlayer(false);
  };

  const onProgress = (data: any) => {
    setProgress(data.currentTime);
  };

  const onBuffer = ({ isBuffering }: any) => {
    setLoadingPlayer(isBuffering);
  };

  const onEnd = () => {
    setStatus("idle");
    setPlaying(false);
    if((playerRef.current as any)?.seek)(playerRef.current as any)?.seek(0);
  };

  const onSeek = (val: number) => {
    if (!streamItem?.videoUrl) return;
    // (playerRef.current as any)?.seek(val);
    setProgress(val);
  };


if(loading)return <View><ActivityIndicator size={'large'}/></View>
  return (
    <>
    <View style={styles.container}>
      {/* Video Background */}
       {streamItem?.videoUrl ? <Video
            ref={playerRef as any}
            poster={streamItem.coverUrl}
            source={{ uri: streamItem.videoUrl }}
            style={styles.video}
            resizeMode="contain"
            paused={!playing}
            muted={muted}
            
            onLoad={onLoad}
            onProgress={onProgress}
            onBuffer={onBuffer}
            onEnd={onEnd}
          />:<View style={styles.video}>
                                {streamItem &&<LiveStreaming setJoined={setJoined} onAudincesChange={(audience:(number |string)[])=>{
                                  setTotalAudience(audience.length)
                                }} isMuted={muted} setStreamItem={setStreamItem} streamItem={streamItem} onFinished={()=>{
console.log("save video");
                                }}/>}
                              </View>}
                              {loadingPlayer && !streamItem?.videoUrl && <View style={[{flex:1},styles.video,globStyle.flexItem,globStyle.alignCenter,globStyle.justifyCenter]}>
                                <ActivityIndicator color={'white'} size={'large'}/>
                                </View>}

      {/* Top Navigation */}

      <LiveHeader noEndStream={streamItem?.videoUrl ? true:false} title="" onBackPress={() => router.back()}/>
      {/* Live Badge & Stream Details */}
      {!streamItem?.videoUrl && <View style={styles.headerInfo}>
        <View style={styles.liveBadge}>
            <Text style={styles.liveText}>● LIVE</Text>
        </View>
        <View style={styles.viewers}>
            <AntDesign name="eye" color={'#fff'} size={24}/>
            <Text style={styles.viewersText}>{totalAudience}</Text>
        </View>
      </View>}

      <Animated.View style={[styles.chatContainer, { height: animatedHeight }]}>
<FlatList
  data={sortedComments}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) => (
    <View style={styles.chatMessage}>
      <View style={styles.iconContainer}>
        {item.profilePicture ? (
          <Image
            source={{ uri: item.profilePicture }}
            style={{ width: 24, height: 24, borderRadius: 12 }}
          />
        ) : (
          <Ionicons name="person-outline" size={16} color="#000" />
        )}
      </View>
      <View style={styles.commentContainer}>
        <Text style={styles.chatUser}>
          {item.username || "Unknown"} •{" "}
          {new Date(item.createdAt).toLocaleTimeString()}
        </Text>
        <Text style={styles.chatText}>{item.content}</Text>
      </View>
    </View>
  )}
/>
<TouchableOpacity  onPress={()=>{setShowComments(!showComments)}}style={{backgroundColor:"rgba(0, 0, 0, 0.49)",padding:5,alignSelf:'flex-start',borderRadius:30,minWidth:50}}><Text style={{color:"white",textAlign:'center'}}>{!showComments ? "Show Comments":"Hide"}</Text></TouchableOpacity>
</Animated.View>

      {/* Interaction & Message Input */}
    

      {/* Like & Share Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity onPress={()=>{
          toggleLike()
        }} style={styles.actionBtn}>
          {liking ? <ActivityIndicator size="small" color="#fff" /> : 
          <AntDesign name={!liked? "heart":"heart"} size={30} color={liked?'red':"#fff"} />
}
          <Text style={styles.actionText}>{likes.length || streamItem?.likesCount}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={()=>{
          handleShare();
        }} style={styles.actionBtn}>
          <Fontisto name="share-a" size={30} color="#fff" />
          <Text style={styles.actionText}>{0}</Text>
        </TouchableOpacity>

        <Pressable onPress={()=>{
if(!loadingProduct)setShowProductsModal(true);
        }} style={styles.imageContainer}>
            {loadingProduct ? <>
            <View style={styles.image}>
              <ActivityIndicator size={30}/>
              </View>
            </>:
            products.slice(0,2).map((product,i)=><Image
            source={{uri:(product.images as any)?.split(",")[0]}} // Replace with your actual image path
            style={i==1?styles.image2:styles.image}
            />)
            }

        </Pressable>
      </View>


      <View style={styles.bottomControllerContainer}>

          <View style={styles.tty}>
      <View style={styles.bottomBar}>
        <TouchableOpacity 
        onPress={()=>{
          setPostCommentModal(true);
        }}
        style={styles.input} 
        >{<Text style={{color:"white"}}>Type your message</Text>}
      </TouchableOpacity>
      </View>
      {/* <View style={styles.imageRow}>
        <Image source={require('../assets/products/lady.png')} style={styles.productImage}/>
        <Image source={require('../assets/products/lady.png')} style={styles.productImage}/>
        <Image source={require('../assets/products/lady.png')} style={styles.productImage}/>
      </View> */}
      </View>

      <View style={styles.bottomController}>
        {/* Pause Button */}
<TouchableOpacity onPress={()=>{
  if(!streamItem?.videoUrl)return
  setPlaying(!playing);
  
}} style={[styles.icon,globStyle.flexItem,globStyle.alignCenter,globStyle.justifyCenter]}>
  <Feather size={25} name={playing ? "pause":"play"} color={"#fff"}/>
</TouchableOpacity>
        {/* Progress Bar (Centered) */}
        <View style={styles.progressContainer}>
          
           <Slider
                  style={{ flex: 1, marginHorizontal: 10 }}
                  minimumValue={0}
                  maximumValue={duration}
                  value={progress}
                  //  onValueChange={(val)=>{
                  //   // console.log("value change");
                  //   onSeek;
                  //   console.log(val)
                  //  }}
                    onSlidingComplete={(val)=>{
                      onSeek(val)
                    }} // Add this
                  minimumTrackTintColor="#FFFFFF"
                  maximumTrackTintColor="#8E8E8E"
                  thumbTintColor="#FFFFFF"
                />
        </View>

        {/* Duration */}
        <Text style={styles.durationText}>{formatSecondsToMMSS(Math.floor(progress))}/{formatSecondsToMMSS(Math.floor(duration))}</Text>
        {/* Mute Button */}
          <TouchableOpacity onPress={()=>setMuted(!muted)}  style={[styles.icon,globStyle.flexItem,globStyle.alignCenter,globStyle.justifyCenter]} >
          <Octicons size={25} name={!muted? "unmute":"mute"} color={"#fff"}/>
          </TouchableOpacity>
      </View>
      
</View>

    </View>
    <PostCommentModal open={postCommentModal} onClose={() => setPostCommentModal(false)} onFinished={handleCommentSubmit}/>
    <ProductsRenderOnModal open={showProductsModal} onClose={() => setShowProductsModal(false)} products={products} error={productError} />
    </>
  );
};

export default LiveStream;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000000" },
  video: { 
    position: "absolute", 
    width: "100%", 
    height: "100%",
},
  header: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    padding: 15 
},
  backButton: { 
    padding: 10 
},
  headerTitle: { 
    fontSize: 18, 
    fontWeight: "bold", 
    color: "#000" 
},
  nextButton: { backgroundColor: "#ff7f00", paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20 },
  nextText: { color: "#fff", fontWeight: "bold" },
  liveBadge: { 
    backgroundColor: "red",
    borderRadius: 30, 
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5
},
commentContainer:{

},
  liveText: { 
    color: "#fff", 
},
imageContainer:{

},
  streamInfo: { 
    flexDirection: "row", 
    alignItems: "center", 
    backgroundColor: 'rgba(255, 255, 255, 0.5)',  
    borderRadius: 30, 
    padding: 5, 
    marginHorizontal: 10, 
    marginTop: 70 
},
  profileImage: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    marginRight: 10 
},
  streamTitle: { 
    fontSize: 14, 
    fontWeight: "500",
    color: '#fff',
},
  earningsText: { 
    fontSize: 12, 
    color: "#eee" 
},
  followButton: { 
    marginLeft: "auto", 
    backgroundColor: "#ff7f00", 
    paddingHorizontal: 20, 
    paddingVertical: 8, 
    borderRadius: 20 
},
  followText: { 
    color: "#fff", 
    fontWeight: "bold" 
},
  chatContainer: {
    left: 10, 
    right: 10,
    bottom:180,
    maxHeight:height/3,
    position:"absolute"
},
  chatMessage: { 
    flexDirection: "row", 
    alignItems: "center", 
    marginBottom: 15
},
  chatUser: { 
    fontSize: 12, 
    color: "#eee", 
    marginLeft: 5 
},
  chatText: { 
    fontSize: 13, 
    color: "#fff", 
    marginLeft: 5 
},
  bottomBar: { 
    flexDirection: "row", 
    alignItems: "center", 
    left: 10, 
    right: 10, 
    backgroundColor: 'rgba(255, 255, 255, 0.2)', 
    paddingHorizontal: 10, 
    borderRadius: 30,
    width: '70%',
    borderWidth: 1.5,
    borderColor: '#fff',
    paddingVertical: 5,
    marginBottom: 20,
},
  input: { 
    flex: 1, 
    paddingVertical: 5,
},
  actionButtons: { 
    position: "absolute",
     bottom: 130, 
     right: 10, 
     alignItems: "center" 
    },
  actionText: { 
    color: "#fff", 
    fontSize: 12, 
    marginTop: 5 
  },
  iconContainer:{
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 30,
  },
  actionBtn:{
    marginBottom: 25,
    alignItems: 'center'
  },
  image: {
    width: 50,
    height: 35,
    borderRadius: 5,
    marginBottom: 10,
    backgroundColor: "#eee",
    resizeMode: "contain",
    right: 20,
    borderWidth: 1.5,
    borderColor: "#fff",
  },  
  image2:{
    width: 50,
    height: 35,
    borderRadius: 5,
    marginBottom: 10,
    backgroundColor: '#eee',
    resizeMode: 'contain',
    top: -28,
    borderWidth: 1.5,
    borderColor: '#fff'
  },
  productImage:{
    width: 70,
    height: 70,
    resizeMode: 'contain',
    backgroundColor: '#eee',
    borderRadius: 5
  },
  imageRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
    paddingHorizontal: 10
  },
  tty:{
    bottom: 0, 
    left: 0, 
    right: 0,
  },
  bottomControllerContainer:{
position:'absolute',
width:"100%",
bottom:30,
left:10
  },
  bottomController: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  icon: {
    width: 40, 
    backgroundColor:"#08070754",
    height: 40,
    borderRadius:20
  },
  progressContainer: {
    flex: 1, // This ensures the progress bar takes up available space
    marginHorizontal: 10, // Space around the progress bar
  },
  progressBar: {
    width: "100%", 
    height: 5, 
    borderRadius: 10, 
    backgroundColor: "#fff",
  },
  durationText: {
    color: "#fff",
    fontSize: 12,
    marginRight: 10
  },
  viewersText:{
    color: "#fff",
    fontSize: 14,
  },
  viewers:{
    flexDirection: "row",
    alignItems: "center",
    gap: 5
  },
  headerInfo:{
    flexDirection: "row",
    borderRadius: 15, 
  
    left: 10,
    gap: 10
  }
  
});