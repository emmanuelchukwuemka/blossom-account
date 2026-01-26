import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  Image,
  TextInput,
  StyleSheet,
  StatusBar,
  Platform,
  ToastAndroid,
  Alert,
  TouchableHighlight,
  Share,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { BidShow, bidshow_live_orders, bidShowProducts } from "../types/types";
import { Colors } from "../../../constants/Colors";
import BidShowVideoBox from "../components/BidShowVideoBox";
import BidShowBottomInfo from "../components/BidShowBottomInfo";
import useNavHeight from "../../../hooks/useNavHeight";
import useNavBottomHeight from "../../../hooks/useNavBottomHeight";
import { avater } from "../../bloomzon-reels/screens/BloomzonReels";
import PostCommentModal from "../../bloomzon-live/components/postCommentModal";
import { encodeNumber, getErrorMessage, parse } from "../../../logics/date";
import { bloomzonlive_api } from "../../../configs/api";
import useUser from "../../../hooks/useUser";
import BidShowListingModal from "../components/BidShowListingModal";
import BidShowMoreOptionsModal from "../components/BidShowMoreOptionsModal";
import CardInfoModal from "../components/CardInfoModal";
import * as Sharing from 'expo-sharing';
import { Product } from "../../types/product.interface";
import { useAdminSettings } from "../../../hooks/useAdminSettings";
import Skeleton from "../../../utils/skeleton";
import { Bloomzon_live_comments } from "../../bloomzon-live/types/bloomzonlive.types";
import useLiveComments from "../../bloomzon-live/hooks/useLiveComments";
import { ReelUserProfile } from "../../types/reels.profile";
import { useProfile } from "../../hooks/useProfile";
import { bloomzonSellerAppApi } from "../../../configs/sellerAppApi";
import { formatToDollars } from "../../../logics/format";
import useRealtimeLiveOrders from "../../bloomzon-live/hooks/useRealtimeLiveOrders";
import AuctionWinnerModal from "../components/AuctionWinnerModal";
import LiveVideoSelling from "../components/LiveVideoSelling";
import { router, useLocalSearchParams, useRouter } from "expo-router";
import { CommonUser } from "bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice";
import ProductService from "services/products/productServices";
import globStyle from "bloomzonlive/glob/style";

const BG_COLOR="#555050ff";
const BidShowLiveScreen = () => {

  const [comments,setComments]=useState<Bloomzon_live_comments[]>([]);
  const [showWinner,setShowWinner]=useState<boolean>(false);
  const [audience,setAudience]=useState<(string | number)[]>([]);
  const commentContainerRef=useRef<FlatList>(null);
  useEffect(() => {
    if (comments?.length) {
      // Wait until items are laid out before scrolling
      setTimeout(() => {
       commentContainerRef.current?.scrollToEnd({ animated: true });
        console.log("Scrolled to end ✅");
      }, 100);
    }
  }, [comments]);
  const [showComments,setShowComments]=useState<boolean>(true);
  const params = useLocalSearchParams();
  const item = useMemo(()=>parse(params as unknown) as BidShow,[params]);

  const [commentModalOpen, setCommentModalOpen] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const [currentProduct,setCurrentProduct]=useState<Product>();
  const [bgLoaded,setBgLoaded]=useState<boolean>(false);

  const [views,setViews]=useState<number>(0);
  const [ended,setEnded]=useState<boolean>(false);
  const [secs,setSecs]=useState<number>(0);
const {adminSettings,loading:adminSettingsLoading}=useAdminSettings();

useLiveComments(item?.id.toString(),setComments);
const {settings:settingsRemote}=useRealtimeLiveOrders(item?.id.toString());

  const [bidShow, setBidShow] = useState<BidShow | null>(null);
  const [loading, setLoading] = useState(true);
  const navHeight = useNavHeight();

  const [loadingProduct,setLoadingProduct]=useState<boolean>(false);
  const [loadingProductError,setLoadingProductError]=useState<string>("");
const [liked,setLiked]=useState<boolean>(false);
const {user,token}=useUser();
const checkIfLiked=async ()=>{
  try{
const res=await bloomzonSellerAppApi.post("/api/v1/reels/check-like/"+item.id.toString(),{
  reelId:item.id.toString(),
  userId:user?.id.toString()
},{
  headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}` 
  }
})
setLiked(res?.data?.isLiked ? true:false);
// console.log(res.data.isLiked);
  }
  catch(err:any){
    console.log(err)
  }
}


const toggleLike=useCallback(async ()=>{
  try{
    if(liked){
const res=await bloomzonSellerAppApi.post("/api/v1/reels/unlike/"+item.id.toString(),{
  reelId:item.id.toString(),
  userId:user?.id.toString()||""
},{
  headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}` 
  }
});
//if success
console.log(res.data);
setLiked(false);
    }
    else{
      const res=await bloomzonSellerAppApi.post("/api/v1/reels/like/"+item.id.toString(),{
  reelId:item.id.toString(),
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
},[user]);

  const fetchProductDetails=async (productId:string)=>{
    if(!productId)return console.log("no product id",{productId});
    try{
      console.log("getting product with id",{productId})
      setLoadingProduct(true);
setLoadingProductError("");


const res=await bloomzonlive_api.get("/product/"+productId);


// console.log("product fetched successfully");
if(res?.data?.product)setCurrentProduct(res.data.product);
else{
  console.log("product not found")
}
    }
    catch(err:any){
setLoadingProductError(getErrorMessage(err));
    }
    finally{
setLoadingProduct(false);
    }
  }


  useEffect(()=>{
checkIfLiked();
  },[]);

    const currentProductIndex=useMemo(()=>{
    return settingsRemote?.currentProductIndex||0;
  },[settingsRemote]);
  useEffect(()=>{
if(currentProductIndex > -1)fetchProductDetails(parse(bidShow?.productsIds)?.[currentProductIndex]?.productId);

  },[currentProductIndex,bidShow?.productsIds]);




const [initialized,setInitialized]=useState<boolean>(false);
  useEffect(() => {
    if (item && !initialized) {
      setBidShow(item);
      setLoading(false);
      setInitialized(true);
    }
  },[item]);

  const [commentError,setCommentError]=useState<string>("");
  const [commentLoading,setCommentLoading]=useState<boolean>(false);
  const [showListing,setShowListing]=useState<boolean>(false);
  const [showMoreOptions,setBidShowMoreOptions]=useState<boolean>(false);
  const [showCardInfo,setShowCardInfo]=useState<boolean>(false);
const {profile,loading:profileLoading,error:profileError,fetchProfile}=useProfile(bidShow?.sellerId||"");


useEffect(()=>{
if(bidShow?.sellerId)fetchProfile(bidShow?.sellerId);
},[bidShow?.sellerId])
  

  
  const shareLink=async ()=>{
try{
  if(Platform.OS==="android"){
   try {
    const result = await Share.share({
      message: `Check out this Bid Show: https://bloomzon.com/bidshow/${encodeNumber(Number(bidShow?.id.toString()))}`,
      title: 'Share Bid Show',
    });

    if (result.action === Share.sharedAction) {
      if (result.activityType) {
        console.log('Shared via:', result.activityType);
      } else {
        console.log('Shared successfully');
      }
    } else if (result.action === Share.dismissedAction) {
      console.log('Share dismissed');
    }
  } catch (error) {
    console.error('Error sharing:', error);
  }
    return console.log("share link not supported on android")
  }
Sharing.shareAsync("https://bloomzon.com/bidshow/"+encodeNumber(Number(bidShow?.id.toString())),{
  dialogTitle:"Share Bid Show",
  mimeType:"text/plain",
  UTI:"public.plain-text",
})
}
catch(err:any){
 console.log(getErrorMessage(err));
}
finally{

}
  }
const navBottomHeight=useNavBottomHeight();
const isLive=useMemo(()=>{
  return !parse(bidShow?.moreOptions)?.videoUrl
},[bidShow?.moreOptions]);
const uri=useMemo(()=>{
return ((currentProduct?.images as any)?.split(",") as string[])?.[0]||""
  },[currentProduct,bidShow]);


  useEffect(()=>{
if(settingsRemote){
  if(settingsRemote.currentAuctionWinner){
    setShowWinner(true);
  }
  else{
    // setShowWinner(fals); user will close it himself
    }
}
  },[settingsRemote])

  const handleCommentSubmit=async (text:string)=>{
      try{
    const data={
        userId: user?.id?.toString(),
      parentId: item.id?.toString(),
      profilePicture: (user as CommonUser).picture|| avater,
      username: ((user as any)?.name|| (user as CommonUser).first_name+" "+(user as CommonUser).last_name) || "unknown",
      content:text,
      isStreamer:false,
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
    
  if (loading || !bidShow) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  
  return (<>
  <StatusBar translucent backgroundColor={BG_COLOR} barStyle="light-content"/>
    <ImageBackground
      source={{ uri}}
      style={styles.bg}
      onLoad={()=>{
        setBgLoaded(true);
      }}
      resizeMode="contain"
    >
      <View style={[styles.overlay, { paddingTop: navHeight ,...(bgLoaded ? {backgroundColor:"rgba(0, 0, 0, 0)"}:{})}]}>
        {/* Header */}
        <View>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image
              source={{ uri: profile?.profilePicture || avater }}
              style={styles.hostAvatar}
            />
            <View>
              <Text style={styles.hostUsername}>@{profile?.pageName || profile?.fullName ||"unknown"}</Text>
              {isLive && <View style={styles.liveRow}>
                <View style={styles.liveBadge}>
                  <Text style={styles.liveText}>LIVE</Text>
                </View>
                <Text style={styles.viewerCount}>{views}</Text>
              </View>}
            </View>
          </View>

          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Promo Banner */}
        {/* <View style={styles.promoBanner}>
          <Ionicons name="car-outline" size={20} color={Colors.primary} />
          <Text style={styles.promoText}>
            <Text style={{ fontWeight: "600" }}>$1.99 Shipping</Text> on your
            first Bloomzon Bid Show purchase!
          </Text>
          <TouchableOpacity>
            <Ionicons name="close" size={16} color="#555" />
          </TouchableOpacity>
        </View> */}
</View>
        {/* Mini Seller Video */}
        <View style={styles.miniVideo}>
          {parse(bidShow.moreOptions).videoUrl ? <BidShowVideoBox videoUrl={parse(bidShow.moreOptions).videoUrl} /> : <LiveVideoSelling isMuted={muted} bidShow={bidShow} onAudincesChange={(audience)=>{
            setAudience(audience)
          }}/>}
        </View>

      <View style={{width:"100%"}}>
<View style={{width:"100%",display:"flex",flexDirection:'row',justifyContent:'space-between',alignItems:'flex-end'}}>

<View style={{width:"85%"}}>

        {comments.length>0&&showComments&&<FlatList
        ref={commentContainerRef}
          data={comments}
          renderItem={({ item }) => (
            <View style={styles.commentRow}>
              <Ionicons name="person-circle-outline" color="white" size={20} />
              <Text style={styles.commentText}>
                <Text style={{ fontWeight: "bold" }}>{item.username} </Text>
                {item.content}
              </Text>
            </View>
          )}
          keyExtractor={(item) => item.id}
          style={styles.commentsList}
        />}
{comments.length>0&&<TouchableHighlight
underlayColor={"#726f6f4a"}
style={{alignSelf:"flex-start"}} onPress={()=>{
  setShowComments(!showComments);
}}><Text style={{paddingHorizontal:10,fontSize:10,color:Colors.primary,textDecorationLine:"underline",textDecorationColor:Colors.primary}}>{!showComments ?"Show comments": "Hide comments"}</Text></TouchableHighlight>
}
        {/* Message Input */}
        <View style={styles.messageBox}>

          <TouchableOpacity
          onPress={() => setCommentModalOpen(true)}
            style={styles.input}
          >

          <Text
          style={{color:"#fff"}}
          >{"Type your message..."}</Text>
          </TouchableOpacity>


          <TouchableOpacity>
            <Ionicons name="send" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
</View>
<View style={{width:"15%",justifyContent:'center',alignItems:'center'}}>
<TouchableOpacity  style={styles.iconButton} onPress={()=>{
toggleLike()
}}>
  <Ionicons name={liked? "heart":"heart-outline"} size={35} color={liked ? "red":"#fff"} />
</TouchableOpacity>

<TouchableOpacity onPress={()=>{
  shareLink();
}} style={styles.iconButton}>
  <MaterialCommunityIcons name="share-outline" size={30} color="#fff" />
</TouchableOpacity>

<TouchableOpacity onPress={()=>setBidShowMoreOptions(true)} style={styles.iconButton}>
  <Ionicons name="ellipsis-horizontal" size={30} color="#fff" />
</TouchableOpacity>

<TouchableOpacity onPress={()=>{setMuted(!muted)}} style={styles.iconButton}>
  <Ionicons name={muted ? "volume-mute-sharp":"volume-high-sharp"} size={30} color="#fff" />
</TouchableOpacity>

<TouchableOpacity onPress={()=>setShowCardInfo(true)} style={styles.iconButton}>
  <Ionicons name="card-outline" size={30} color="#fff" />
</TouchableOpacity>

<TouchableOpacity onPress={()=>setShowListing(true)} style={styles.iconButton}>
  <MaterialCommunityIcons name="card-bulleted" size={30} color="#fff" />
</TouchableOpacity>

</View>
</View>


        {/* Product & Auction Info */}
        {loadingProduct ? 
        <View style={[{width:"100%",height:140,display:"flex",alignItems:"center",justifyContent:"center"},{
          
        }]}><ActivityIndicator size="large" color={Colors.primary} /></View>:
        loadingProductError ? <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.justifyCenter]}>
<Text style={{padding:20,color:"#d9cfcfff"}}>{loadingProductError}</Text>
          </View>:
        
        <BidShowBottomInfo onSendComment={handleCommentSubmit} productIdDetails={parse(bidShow?.productsIds)?.[currentProductIndex||0]} currentProduct={currentProduct as Product} auctionEnded={false} bidShow={bidShow} />
        }

        <View style={{height:navBottomHeight}}/>
      </View>






    </View>
    </ImageBackground>
    <PostCommentModal
      open={commentModalOpen}
      onClose={() => setCommentModalOpen(false)}
      onFinished={handleCommentSubmit}
    />

    <BidShowListingModal
    open={showListing}
    onClose={() => setShowListing(false)}

    BidShow={bidShow}
    
    />

    <BidShowMoreOptionsModal
    open={showMoreOptions}
    onClose={() => setBidShowMoreOptions(false)}
profile={profile as ReelUserProfile}
    BidShow={bidShow}
    
    />
    <CardInfoModal
    open={showCardInfo}
    onClose={() => setShowCardInfo(false)}

    BidShow={bidShow}
    />
    <AuctionWinnerModal isUser={settingsRemote?.currentAuctionWinningOrder?.userId==user?.id} open={showWinner} onClose={() => setShowWinner(false)} data={settingsRemote} />
    </>
  );
};

export default BidShowLiveScreen;

const styles = StyleSheet.create({
  bg: { flex: 1 ,backgroundColor:BG_COLOR},
  iconButton:{
padding:6,
backgroundColor:"rgba(0,0,0,0.5)",
borderRadius:50,
marginBottom:5
  },
  overlay: {
    flex: 1,
    justifyContent:'space-between',
    flexDirection: "column",
    backgroundColor: BG_COLOR,//"rgba(0,0,0,0.45)",
    paddingHorizontal: 15,
  },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerLeft: { flexDirection: "row", alignItems: "center" },
  hostAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  hostUsername: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  liveRow: { flexDirection: "row", alignItems: "center", marginTop: 2 },
  liveBadge: {
    backgroundColor: "red",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  liveText: { color: "#fff", fontWeight: "bold", fontSize: 10 },
  viewerCount: { color: "#fff", marginLeft: 8, fontSize: 12 },
  promoBanner: {
    backgroundColor: "#fff",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    marginTop: 15,
    justifyContent: "space-between",
  },
  promoText: { color: "#333", flex: 1, marginHorizontal: 8, fontSize: 12 },
  miniVideo: { position: "absolute", top: 160, left: 10 },
  commentsList: {  flexGrow: 0,borderRadius:10,padding:10,maxHeight:200},
  commentRow: { flexDirection: "row", alignItems: "center", marginVertical: 4,
    backgroundColor:"rgba(0, 0, 0, 0.59)",
    alignSelf:"flex-start",
    padding:10,
    borderRadius:30
   },
  commentText: { color: "#fff", marginLeft: 6, fontSize: 13 },
  messageBox: {
    backgroundColor: "rgba(0, 0, 0, 0.72)",
    borderRadius: 25,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginTop: 10,
    marginBottom: 10,
  },
  input: { color: "#fff", flex: 1, paddingVertical: 10 },
  footer: {
    borderTopWidth: 0.5,
    borderTopColor: "rgba(255,255,255,0.2)",
    paddingVertical: 10,
    alignItems: "center",
  },
  footerText: { color: "#fff", fontWeight: "500" },
});
