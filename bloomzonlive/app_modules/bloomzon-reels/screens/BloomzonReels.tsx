import { View, Text, StyleSheet, ActivityIndicator, StatusBar, Image, Alert } from 'react-native'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import HeaderBar from '../components/headerBar'
import SellerProfile from '../components/sellerProfile'
import globStyle, { height, screenPadding, statusBarHeight, width } from '../../../glob/style'
import VideoControls from '../components/PlayerControls'
import CommentSectionOverlay from '../components/CommentSectionOverlay'
import MoreOptions from '../components/MoreOptions'
import ClickableIcon from '../components/ClickableIcon'
import { AntDesign, FontAwesome, FontAwesome5, Ionicons } from '@expo/vector-icons'
import { createVideoPlayer, VideoView } from 'expo-video'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Product } from '../../types/product.interface'
import ReelProductImage from '../components/ReelProductImage'
import CommentModal from '../components/comments/comment.modal'
import { REELS_COMMENTS } from '../components/comments/staticData'
import { BloomzonReels, ReelsComments } from '../types/reels.types'
import { bloomzonlive_api } from '../../../configs/api'
import { reelData } from '../hooks/catchFilesLocally'
import Skeleton from '../../../utils/skeleton'
import numberToSocialMediaFormat from '../../../utils/NumberToSocialMidiaFormat'
import useUser from '../../../hooks/useUser'
import { generateRequestId, getCurrentDateString, getMySqlTimestamp } from '../../../logics/lib'
import { bloomzonSellerAppApi } from '../../../configs/sellerAppApi'
import { getErrorMessage, parse } from '../../../logics/date'
import { useDispatch, useSelector } from 'react-redux'
import { BloomzonTvAppState, CommonUser, setReplyComment } from '../../bloomzon-tv/redux-store/bloomzon-tv.slice'
import ProductModal from '../components/ProductModal'
import { Colors } from 'bloomzonlive/constants/Colors'
import ProductService from 'services/products/productServices'
import ProductsRenderOnModal from 'bloomzonlive/app_modules/bloomzon-live/components/ProductsRederOnModal'
import { RetailedProduct } from 'bloomzonlive/app_modules/blozomSearch/staticData/products.interface'
export const SAMPLE_VIDEO_URL = ['https://res.cloudinary.com/dms52tipw/video/upload/v1738838462/ydacuejqtfaarmbg2o29.mp4',"https://www.w3schools.com/html/mov_bbb.mp4","https://www.appsloveworld.com/wp-content/uploads/2018/10/640.mp4",'https://res.cloudinary.com/dms52tipw/video/upload/v1746731938/tartqvhiyvttgv8ltcko.mp4','https://res.cloudinary.com/dms52tipw/video/upload/v1739192283/ssodgkybcxukhp9fhv6c.mp4']
export const avater="https://res.cloudinary.com/dms52tipw/image/upload/v1756304073/images_rcaw3p.png"
const BloomzonReelComponent:React.FC<{isActive:boolean,item:BloomzonReels}> = ({isActive,item}) => {
      const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showMoreOptions, setShowMoreOptions] = useState(false);
// const randomUrl =;
const [loading,setLoading]=useState<boolean>(true);
const [showCommentModal,setCommentModal]=useState<boolean>(false);
const [comments,setComments]=useState<ReelsComments[]>([]);
const [liked,setLiked]=useState<boolean>(false);
const [viewed,setViewed]=useState<boolean>(false);
const {user,token}=useUser();
const [loadingComments,setLoadingComments]=useState<boolean>(false);
const {replyComment} = useSelector((root:{bloomzontv:BloomzonTvAppState})=>root.bloomzontv);

const [reelProductsModal,setReelProductsModal]=useState<boolean>(false)
const [showAllProducts,setShowAllProducts]=useState<boolean>(false);
const [allProducts,setAllProducts]=useState<Product[]>([]);
const [loadingAllProducts,setLoadingAllProducts]=useState<boolean>(false);
const [allProductsError,setAllProductsError]=useState<string>("");
const dispatch=useDispatch();

const fetchAllProducts=async ()=>{
  try{
    setAllProductsError("")
    setLoadingAllProducts(true);
     const UserId=products?.[0]?.sellerId;
    if(!UserId)return;
 const res=await bloomzonlive_api.get("/product/seller/"+UserId, {
      headers:{
        Authorization: `Bearer ${token}`
      }
    })
    if(res?.data?.data && res?.data?.data?.length>0)setAllProducts(res.data.data);
    // console.log(res.data)
  }
  catch(err:any){
setAllProductsError(getErrorMessage(err))
  }
  finally{
    setLoadingAllProducts(false);
  }
}
const getReelComments=useCallback(async ()=>{
  try{
    setLoadingComments(true);
const res=await bloomzonSellerAppApi.get("/api/v1/reels/reel-comments/"+item.id,{
  headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}`
  }
});
console.log(res.data);
setComments(res.data);
  }
  catch(err:any){
    console.log('reel comments error',err)
  }
  finally{
    setLoadingComments(false);
  }
},[])
const incrementView=async ()=>{
  try{
    if(viewed)return;
const res=await bloomzonSellerAppApi.put("/api/v1/reels/increment-reel-views/"+item.id,{
  headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}`
  }
});
console.log(res.data);
setViewed(true)
  }
  catch(err:any){
console.log('increement error',err);
  }
}
//check if user liked this reel
const [likedIncluded,setLikedIncluded]=useState<boolean>();
const checkIfLiked=async ()=>{
  try{
const res=await bloomzonSellerAppApi.post("/api/v1/reels/check-like/"+item.id,{
  reelId:item.id,
  userId:user?.id.toString()
},{
  headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}` 
  }
})
setLiked(res?.data?.isLiked ? true:false);
setLikedIncluded(true);
// console.log(res.data.isLiked);
  }
  catch(err:any){
    console.log(err)
  }
}
 
const toggleLike=useCallback(async ()=>{
  try{
    if(liked){
const res=await bloomzonSellerAppApi.post("/api/v1/reels/unlike/"+item.id,{
  reelId:item.id,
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
      const res=await bloomzonSellerAppApi.post("/api/v1/reels/like/"+item.id,{
  reelId:item.id,
  userId:user?.id.toString()||""
},{
        headers:{
          "Content-Type":"application/json",
          "Authorization":`Bearer ${token}` 
        }
      });
console.log(res.data);
      setLiked(true);
    }
  }
  catch(err:any){
    console.log('like reel error',err)
    Alert.alert(getErrorMessage(err));
  }
},[user,liked]);

const [postingComment,setPostingComment]=useState<string>("");
const handleAddComment=useCallback(async (text:string)=>{


  try{

    const comment={
    userId:user?.id.toString(),
    profilePicture:(user as CommonUser)?.picture||avater,
    username:(user as any).name||((user as CommonUser)?.first_name +" "+(user as CommonUser).last_name),
    content:text,
    isStreamer: false,
    replyId:replyComment?replyComment.id:undefined,///if o replyied to someone
  }
  const id=generateRequestId();
  setComments([...comments,
  {
  ...comment,
    likes:[],
    id,
  loading:true,
    createdAt:getMySqlTimestamp(),
    updatedAt:getMySqlTimestamp()
  }]);
  setPostingComment("");
  //send comment
  console.log(comment);
  const res=await bloomzonSellerAppApi.post("/api/v1/reels/create-comment/"+item.id,comment,{
    headers: {
    token:token
    }
  });
  // console.log(res.data);
setComments((comments)=>{
 return comments.map((c)=>{
   if(c.id===id){
     return {
       ...c,
       loading:false
     }
   }
   return c
 }) 
})
if(replyComment)dispatch(setReplyComment(null));
  getReelComments();
  
  }
  catch(err:any){
console.log('posting comment',err)
  }
  finally{
    // console.log("posting comment operation completed.")
  }
},[replyComment]);

  // Player instance
  //task 1 download the video
  const playerRef = useRef<ReturnType<typeof createVideoPlayer> | null>(null);

  const [products,setProducts]=useState<Product[]>([]);
  
const goNext = ()=>{
  console.log("play next video")
}
  // Register listener for status updates
  // Listen for playback updates (progress, duration & mute)

  const initialized=useRef(false);
const [status,setStatus]=useState<string>("");
useEffect(() => {
  // setLoading(!item.loaded)

    if(initialized.current)return
const url=encodeURI(item.videoUrl || item.moreOptions.videoCoverImageUrl);
    if(playerRef.current){
      playerRef.current.replaceAsync({uri:url})
    }
    playerRef.current = createVideoPlayer({ uri:url });
  initialized.current=true
  
}, [loading, item,initialized.current])
const VideoPlayer=useMemo(()=>{
  return playerRef.current
},[playerRef.current]);
if(!VideoPlayer){
  console.log("video player still not found")
}
useEffect(() => {
  if(VideoPlayer){
  VideoPlayer.timeUpdateEventInterval=1
  VideoPlayer.loop=true
      setDuration(VideoPlayer.duration);
  const sub = VideoPlayer.addListener("timeUpdate", (status) => {
    // console.log("updates ..",status)
    // console.log("duration is ",VideoPlayer.duration);
      setDuration(VideoPlayer.duration);
          if (VideoPlayer.status === "readyToPlay") {
        setProgress(status.currentTime);

      }
      // setProgress(status.bufferedPosition);
      // setIsMuted(status.isMuted);
  });
const statuslistener=VideoPlayer.addListener("statusChange", (status) => {
  setStatus(status.status);
console.log('status change:',status);
setLoading(status.status==="loading");
setLoading(status.status==='loading');
if(status.status==='idle'){
  // goNext()// or repeat the video instead
// VideoPlayer.seekBy(0);
console.log("video resets...")
}
else if(status.status==='readyToPlay'){
  setLoading(false);
}
})




  return () => {
    sub.remove()
  statuslistener.remove();
  VideoPlayer?.release()
  };

  }
}, [VideoPlayer]);    // <- only run once

useEffect(()=>{
  if(!VideoPlayer)return
if(VideoPlayer?.status==="readyToPlay" && isActive){
  console.log("ready to play")
if(!isPlaying)setIsPlaying(true)//start playing
}
else if(!isActive){
  setIsPlaying(false)
}
},[VideoPlayer?.status,isActive])
useEffect(()=>{
  if(isActive)incrementView();
},[isActive]);
// Play / Pause
useEffect(() => {
  if(!VideoPlayer)return
  if(VideoPlayer.status==="readyToPlay"){
    isPlaying ? VideoPlayer.play() : VideoPlayer.pause();
  }
}, [isPlaying,VideoPlayer]);

// Mute / Unmute
// useEffect(() => {
//    VideoPlayer.muted=isMuted
// }, [isMuted]);

  // Mute / Unmute
  useEffect(() => {
    if(!VideoPlayer)return
    VideoPlayer.muted=isMuted
  }, [isMuted]);
    const verticalButtons = useMemo(() => [
        {
          onPress:()=>{
toggleLike();
          },
            value: numberToSocialMediaFormat(liked && !likedIncluded ? item.likesCount+1 : item.likesCount),
            icon: <Ionicons name={liked ? "heart" : "heart-outline"} size={24} color={Colors.white} />,
        },
        {
          onPress:()=>{
   getReelComments();
setCommentModal(true);
          },
            value: numberToSocialMediaFormat(comments.length||item.commentsCount),
            icon: <FontAwesome name="commenting-o" size={24} color={Colors.white} />
        },
        // {
        //     value: numberToSocialMediaFormat(50000),
        //     icon: <Ionicons name="arrow-redo-sharp" size={24} color={Colors.white} />
        // },
        {
            value: 'Start Order',
            icon: <AntDesign name="inbox" size={24} color={Colors.white} />,
            onPress:()=>{

setReelProductsModal(true);
          }
        },
        {
            value: "All",
            icon: <AntDesign name="shopping-cart" size={24} color={Colors.white} />,
            onPress:()=>{
              fetchAllProducts();
              setShowAllProducts(true);
              setReelProductsModal(true);
            }
        },
        {
          onPress:()=>{
setShowMoreOptions(true);
          },
            value: "More",
            icon: <FontAwesome5 name="ellipsis-h" size={24} color={Colors.white} />
        }
    ], [liked,user,comments])
const [fetchingProduct,setFetchingProduct]=useState<boolean>(true);

const fetchProducts=async ()=>{
  try{
    setFetchingProduct(true);
    const data=parse(item.productIds)?.length >0? parse(item?.productIds):(typeof parse(item.moreOptions).productIds=='string'?parse(item.moreOptions).productIds:JSON.stringify(parse(item.moreOptions).productIds));

if(data && data?.length==0 && !data)return setFetchingProduct(false);
console.log(data);
const res=await bloomzonlive_api.get("/product-ids/"+data);
// setProducts(res.data.data);
console.log(res.data)
if(res?.data?.data && res?.data?.data?.length>0)setProducts(res.data.data);
//test
if(data?.[0])ProductService.getRetailerProductById(data?.[0]).then((res:any)=>{
  console.log(res);
}).catch((err)=>{
  console.log(err);
});

  }
  catch(err:any){
//  console.error('error fetching reels products',{err});
  }
  finally{
    setFetchingProduct(false)
  }
}

const init=()=>{
  // console.log('init called with user:',user);
    fetchProducts();
  checkIfLiked();
}

useEffect(()=>{
if(user && item)init();
else{
  console.log("user not found could not initialized.")
}
},[user,item]);

const insets = useSafeAreaInsets();
const statusBarHeight=insets.top
// todo : add tab product should show o modal 
const [showProductModal,setShowProductModal]=useState<boolean>(false);
const [selectedProduct, setSelectedProduct]=useState<Product>();
if(status=="error")return <></>//remove the video that retures error
return (<>
      <View style={{flex:1}}>
        <View style={styles.container}>
            <View style={[styles.page,{
              minHeight:height-statusBarHeight
            }]}>
                <View style={[styles.pageContainer]}>

                    <SellerProfile isActive={isActive} user={user} reel={item}/>
                    <View>
                        <View style={[globStyle.flexItem, globStyle.flexBetween, globStyle.alignEnd]}>
                          
                          <View>

                            {<CommentSectionOverlay
                                messages={[
                                       ...comments.slice(0,3).map((e)=>{
                                      return {
  userId: e.userId, content: e.content
                        
                                      }
                                    })
                                ]}
                                onServicePress={(label) => console.log("Selected: ", label)}
                            />}
                            <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexGap10,{
                              paddingVertical:15
                            }]}>
{!fetchingProduct && products.map((e:any,i:number)=>{
if(!e?.images)return <></>
 return <ReelProductImage onPress={()=>{
  setSelectedProduct(e);
  setShowProductModal(true);
  console.log("reels....")
 }} src={typeof e.images=='string'?e?.images?.split(",")[0]:e.images[0]} key={i}/> 
 
})}
                            </View>
                          </View>

                            <View style={[{ width: 40, display: 'flex', gap: 10, marginLeft: 20, alignItems: 'center' }]}>
                                {verticalButtons.map((e, i: number) => (
                                    <ClickableIcon
                                        key={i}
                                        icon={e.icon}
                                        value={e.value}
                                        onPress={() => {
                                           e.onPress && e.onPress();
                                        }}
                                    />
                                ))}
                            </View>
                        </View>
                        <View style={{ height: 20 }} />
                       <VideoControls
    isPlaying={isPlaying}
    onPlayPause={() => setIsPlaying(!isPlaying)}
    isMuted={isMuted}
    onToggleMute={() => setIsMuted(!isMuted)}
    progress={progress}
    duration={duration}
    onSeek={(value) => {
        // value: 0-10, duration: total seconds
        const seekToSeconds = (value / 10) * duration; // value as percent of duration
        if(value<=0 || !VideoPlayer)return 
        VideoPlayer.seekBy(Number(seekToSeconds));
        setProgress(Number(seekToSeconds)); // update progress in seconds

    }}
/>
                    </View>
                </View>
            </View>
            <MoreOptions reel={item} setShowModal={setShowMoreOptions} showModal={showMoreOptions} />


                    {!loading && <VideoView
player={VideoPlayer as any}

nativeControls={false}
contentFit='contain'
contentPosition={{dy:-(statusBarHeight*2),dx:0}}
                            style={[styles.video,{
        height:height+statusBarHeight,
        // marginTop:-(statusBarHeight)
                            }]}
                          
                        />}
                        {loading && <View style={[styles.video,globStyle.flexItem,globStyle.justifyCenter,globStyle.alignCenter,
                          {
        height:height+statusBarHeight,
       marginTop:-(statusBarHeight*3)

                          }
                        ]}>
                          
                          <ActivityIndicator size="large" color="#fff" />
                          </View> }
        </View>
      </View>

<CommentModal
  visible={showCommentModal}
  loadingComments={loadingComments}
  onClose={() => setCommentModal(false)}
  comments={comments as ReelsComments[]}
  onSend={handleAddComment}
/>
<ProductModal
product={selectedProduct as Product}
visible={showProductModal}
onClose={() => setShowProductModal(false)}
/>

<ProductsRenderOnModal
products={showAllProducts ? allProducts:products}
open={reelProductsModal}
error={allProductsError}
loading={loadingAllProducts}
onClose={() => setReelProductsModal(false)}

/>
</>
    )
}

export default BloomzonReelComponent

export const ReelsBg="rgba(38, 43, 46, 1)"
const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        backgroundColor:ReelsBg,
        position:'relative'
    },
    video: {
        width: "100%",
        position:'absolute',
        height:height-statusBarHeight,
        top:0,
        left:0,
        backgroundColor: 'rgba(0,0,0,0)',
        zIndex:1
    },
    page: {
        backgroundColor: undefined, padding: screenPadding, position: 'relative',
        minHeight: height,
        width: width,
        zIndex:2
    },
    pageContainer: {
        display: 'flex',
        height: '88%',
        justifyContent: 'space-between',
    }
  }
)