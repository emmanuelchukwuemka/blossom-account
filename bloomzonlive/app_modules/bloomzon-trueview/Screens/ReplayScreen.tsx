import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
  Animated,
  ScrollView,
  TextInput,
  Alert,
  Platform,
  ToastAndroid,
  Pressable,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ContactusModal from "../components/ContactusModal";
import MoreActionsModal from "../components/MoreActionsModal";
import { PRIMARY_COLOR } from "../constant/colors";
import Video from "react-native-video";
import Trueview_profile from "../components/trueview_profile";
import useUser from "../../../hooks/useUser";
import { Bloomzon_live_comments } from "../../bloomzon-live/types/bloomzonlive.types";
import { bloomzonlive_api } from "../../../configs/api";
import { avater } from "../../bloomzon-reels/screens/BloomzonReels";
import { getErrorMessage, parse } from "../../../logics/date";
import PostCommentModal from "../../bloomzon-live/components/postCommentModal";
import { height } from "../../../glob/style";
import { checkIfLiked } from "../../helpers/checkIfLiked";
import { Product, Store } from "../../types/product.interface";
import { router, useLocalSearchParams, usePathname } from "expo-router";
import { useIsFocused } from "bloomzonlive/hooks/useIsFocused";
import useLiveComments from "bloomzonlive/app_modules/bloomzon-live/hooks/useLiveComments";
import { bloomzonSellerAppApi } from "bloomzonlive/configs/sellerAppApi";
import { CommonUser } from "bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice";
import ProductService from "services/products/productServices";

export default function ReplayScreen () {
  const [isLive,setIsLive]=useState<boolean>(false)
  const [showPopup, setShowPopup] = useState(false);
  const [showAllChats, setShowAllChats] = useState(false);
  const slideAnim = useRef(new Animated.Value(300)).current;
  const [contactVisible, setContactVisible] = useState(false);
  const [moreVisible, setMoreVisible] = useState(false);
  const [comments,setComments]=useState<Bloomzon_live_comments[]>([]);
  const {token,user}=useUser();
  const [postCommentOpen,setPostCommentOpen]=useState<boolean>(false);

  useEffect(() => {
console.log("reply mounted...")
  }, []);

  const item  = parse((useLocalSearchParams() as any).item)
item.videoUrl=item?.videoUrl||  parse(item?.moreOptions).videoUrl||""

  useLiveComments(item.id.toString(), setComments);
  const [reply,setReply]=useState<Bloomzon_live_comments|null>(null);
  const handleCommentSubmit=async (text:string)=>{
    try{
  const data={
      userId: user?.id?.toString(),
    parentId: item.id?.toString(),
    profilePicture:  avater,
    username: ((user as CommonUser)?.first_name +" "+(user as CommonUser)?.last_name) || ((user as any)?.name|| "Unknown"),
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
  
  const [liked,setLiked]=useState<boolean>(false);


  const [loading,setLoading]=useState<boolean>(false);
  const [products,setProducts]=useState<Product[]>([]);
  const [error,setError]=useState<string>("");
 const fetchProducts=async ()=>{
      try{
        setLoading(true);
        const data=JSON.stringify(item.productIds||item?.moreOptions?.productIds||[63,91,92]);
     

    if(data.length==0)return setLoading(false);
    const res=await bloomzonlive_api.get("/product-ids/"+data);
    if(res?.data?.data && res?.data?.data?.length>0)setProducts(res.data.data);
      }
      catch(err:any){
    console.error('fetch product error',{err});
      }
      finally{
        setLoading(false)
      }
    }
    const init=async ()=>{
        try{
          console.log("initializing...")
    
          const liked=await checkIfLiked(storeDetails?.id?.toString()||"",user?.id?.toString()||"",token);
          setLiked(liked)
        }
        catch(err:any){
          console.log("failed to fetch likes",err);
          setError(getErrorMessage(err));
        }
        finally{
  
        }
      }

const [liking,setLiking]=useState<boolean>(false);
const toggleLike=useCallback(async ()=>{
  try{
    setLiking(true);
    if(liked){
const res=await bloomzonSellerAppApi.post("/api/v1/reels/unlike/"+item?.id.toString(),{
  reelId:item?.id.toString(),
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
      const res=await bloomzonSellerAppApi.post("/api/v1/reels/like/"+item?.id?.toString(),{
  reelId:item?.id.toString(),
  userId:user?.id.toString()||""
},{
        headers:{
        "Content-Type":"application/json",
          "Authorization":`Bearer ${token}` 
        }
      });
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
},[user,item]);


          const [storeDetails,setStoreDetails]=useState<Store|null>(null);
          const [loadingStoreDetails,setLoadingStoreDetails]=useState<boolean>(true);
          const [loadingStoreDetailsError,setLoadingStoreDetailsError]=useState<string>("");

       const getStoreOfProduct=async (product:Product)=>{//use the first product to know which store owns it
            try{
      setLoadingStoreDetails(true);
              const res=await bloomzonlive_api.get("/stores/of-product/"+product.id);
              if(res.data.data.metadata)res.data.data.metadata=parse(res.data.data.metadata)
            if(res.data.data)setStoreDetails(res.data.data);
      
            }
            catch(err:any){
              console.log(err)
              setLoadingStoreDetailsError(getErrorMessage(err));
            }
            finally{
              setLoadingStoreDetails(false)
            }
          }
      useEffect(()=>{
      fetchProducts();
      
      },[]);

      useEffect(()=>{
if(storeDetails)init()
      },[storeDetails])
useEffect(()=>{
  if(products.length>0)getStoreOfProduct(products[0]);
},[products])
const focused=useIsFocused();




  return (
    <>
    <View style={styles.container}>
       <ImageBackground source={{ uri: item.coverUrl }} style={styles.background}>
        {/* 🔹 Video */}
        <Video
          source={{ uri: item.videoUrl }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          // controls
        paused={!focused}
          repeat
        />
        {/* dark overlay (non-interactive) */}
        <View style={styles.overlay} pointerEvents="none" />
        {/* Top nav (back + close) */}
        <View style={styles.topNav}>
          <TouchableOpacity
            onPress={() =>router.replace("/(tabs)/trueview")}
            style={styles.topIcon}
          >
            <Ionicons name="arrow-back" size={25} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity
                        onPress={() => {
                          router.push({
                            pathname:"/bloomzon-trueview/trueViewScreen"
                          })
                        }}

            style={styles.topIcon}
          >
            <Ionicons name="close" size={25} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Store header pill */}
        <View style={styles.storePill}>
         
<Trueview_profile storeDetails={storeDetails} user={user} item={item}/>
          <View>
            <TouchableOpacity onPress={() => {
              if(!storeDetails)return Alert.alert("Store not found","Store details not found for this live session. probably because there is no product linked to this live session yet.")
                        
         router.push({
           pathname:"/bloomzon-trueview/StoreDetails",
           params:{item:JSON.stringify(storeDetails),video:JSON.stringify(item)}
         })
         }} style={styles.visitBtn}>
              <Text style={styles.visitText}>Visit store</Text>
            </TouchableOpacity>
          </View>
        </View>

        {isLive && <View style={styles.qTag}>
          <Text style={styles.qTagText}>Q&A LIVE</Text>
        </View> }

        {/* Right vertical menu */}
        <View style={styles.sideMenu}>
          <TouchableOpacity
            onPress={() =>{
              // (navigation.navigate as any)("SelectedProducts" as never,{item});
              router.push({
                pathname:"/bloomzon-trueview/SelectedProducts",
                params:{item:JSON.stringify(item)}
              })
            }}
            style={styles.sideItem}
          >
            <Image
              source={require("../assets/icons/startorder.png")}
              style={styles.sideIcon}
            />
            <Text style={styles.sideIconText}>Start Order</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              // (navigation.navigate as any)("AllProducts" as never,{item})
              router.push({
                pathname:"/bloomzon-trueview/AllProducts",
                params:{item:JSON.stringify(item)}
              });
            }}
            style={styles.sideItem}
          >
            <Image
              source={require("../assets/icons/all-product.png")}
              style={styles.sideIcon}
            />
            <Text style={styles.sideIconText}>All Products</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>{ 
              if(!storeDetails)return Alert.alert("Store not found","Store details not found for this live session. probably because there is no product linked to this live session yet.");
              setContactVisible(true)}}
            style={styles.sideItem}
          >
            <Image
              source={require("../assets/icons/contact-us.png")}
              style={styles.sideIcon}
            />
            <Text style={styles.sideIconText}>Contact Us</Text>
          </TouchableOpacity>

    <TouchableOpacity
            onPress={() =>{ 
              console.log("category presshed...")
        router.push("/(tabs)/category")
            }
            
            }
            style={styles.sideItem}
          >
            <Ionicons
             name="grid"
             color={"white"}
             size={30}
            />
            <Text style={styles.sideIconText}>Category</Text>
          </TouchableOpacity>
          {/* <TouchableOpacity
            onPress={() => (navigation.navigate as any)("CategoryScreen" as never,{item})}
            style={styles.sideItem}
          >
            <Image
              source={require("../assets/icons/category-2.png")}
              style={styles.sideIcon}
            />
            <Text style={styles.sideIconText}>Category</Text>
          </TouchableOpacity> */}

          <TouchableOpacity
            onPress={() => setMoreVisible(true)}
            style={styles.sideItem}
          >
            <Image
              source={require("../assets/icons/more.png")}
              style={styles.sideIconMore}
            />
            <Text style={styles.sideIconText}>More</Text>
          </TouchableOpacity>
        </View>

        {/* Chat area */}
        <View style={styles.chatArea}>
          {showAllChats && (
            <FlatList
           
  data={comments}
  keyExtractor={(item, i) => i.toString()}
  renderItem={({ item }) => {
    let repliedUser: string | undefined;

    if (item.replyId) {
      const parent = comments.find((c) => c.id === item.replyId);
      repliedUser = parent?.username;
    }

    return (
      <View
        style={[
          styles.chatBubble,
          !item.isStreamer ? styles.chatText : styles.orangeBubble,
        ]}
      >
        {item.replyId ? (
          <Text style={!item.isStreamer ? styles.chatText : styles.orangeText}>
            {item.username} replied to {repliedUser ?? "Unknown"}: {item.content}
          </Text>
        ) : (
          <Text style={!item.isStreamer ? styles.chatText : styles.orangeText}>
            {item.content}
          </Text>
        )}
      </View>
    );
  }}
  inverted
/>)}

</View>
        {/* toggle arrow for chat list */}
        <View style={styles.toggleChat}>
          <TouchableOpacity
            style={styles.uploadBtn}
            onPress={() => setShowAllChats(!showAllChats)}
          >
            {showAllChats ? (
              <Ionicons name="chevron-up" size={20} color="#fff" />
            ) : (
              <Ionicons name="chevron-down" size={20} color="#fff" />
            )}
          </TouchableOpacity>
        </View>

        {/* Input bar */}
        <Pressable onPress={()=>{
          setPostCommentOpen(true);
          console.log("pressed...")
        }} style={styles.inputBar}>
          <Text
            style={[styles.inputText,{color:'white'}]}
          >Type a message...</Text>
          <TouchableOpacity onPress={toggleLike} style={styles.thumbBtn}>
            {/* <Image
              source={require("../assets/icons/like.png")}
              style={styles.thumbIcon}
            /> */}
{liking  ? <ActivityIndicator size="small" color="white" /> : 
            <Ionicons name={liked ? "heart" : "heart-outline"} size={30} color={liked ? "red" : "white"} />}
            
          </TouchableOpacity>
        </Pressable>

        {/* Popup card (bottom) */}
        {/* {showPopup && (
          <Animated.View
            style={[
              styles.popupContainer,
              { transform: [{ translateY: slideAnim }] },
            ]}
          >
            <TouchableOpacity
              onPress={() => setShowPopup(false)}
              style={styles.popupClose}
            >
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.popupText}>
              Hello, Imobighe Uanzekin, the merchant handed you a business card,
              please check
            </Text>
            <View style={styles.businessCard}>
              <Image
                source={require("../assets/icons/Ellipse -2.png")}
                style={styles.cardImage}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>
                  Shenzhen Wenjie Technology Co., Ltd.
                </Text>
                <View style={styles.cardTags}>
                  <Text style={styles.cardTag}>1 YR</Text>
                  <Image
                    source={require("../assets/icons/china-flag-icon.png")}
                    style={styles.flag}
                  />
                  <Text style={styles.cardTag2}>CN</Text>
                  <Image
                    source={require("../assets/icons/crown-dollar.png")}
                    style={styles.moneyIcon}
                  />
                </View>
              </View>
            </View>
            <Text style={styles.tipText}>
              Tip: After receiving, you can view the business card on the chat
              page.
            </Text>
            <TouchableOpacity style={styles.checkBtn}>
              <Text style={{ color: "#fff", fontWeight: "bold" }}>
                Check and thanks
              </Text>
            </TouchableOpacity>
          </Animated.View>
        )} */}

        {/* Contact modal */}
        {storeDetails && <ContactusModal
          visible={contactVisible}
          onClose={() => setContactVisible(false)}
          store={storeDetails}
        />}
        {/* More Actions modal */}
        <MoreActionsModal
          visible={moreVisible}
          item={item}
          onClose={() => setMoreVisible(false)}
        />
      </ImageBackground>
    </View>
    <PostCommentModal  open={postCommentOpen} onClose={()=>setPostCommentOpen(false)} onFinished={handleCommentSubmit}/>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1, resizeMode: "cover" },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)", // adjust alpha to taste
    zIndex: 1,
  },

  topNav: {
    marginTop: 20,
    position: "absolute",
    top: 40,
    left: 12,
    right: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    zIndex: 30,
  },
  topIcon: {
    padding: 6,
    borderRadius: 20,
  },

  storePill: {
    marginTop: 120,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 20,
  },
  storeInfo: {
    width: "70%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 16,
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "rgba(255,255,255,0.14)",
    alignItems: "center",
  },
  logo: { width: 36, height: 36, borderRadius: 18 },
  storeTextWrap: { marginLeft: 10 },
  storeTitle: { color: "#fff", fontWeight: "700", fontSize: 13 },
  storeSub: { color: "#fff", opacity: 0.9, fontSize: 11 },

  storeActions: { flexDirection: "row" },
  followBtn: {
    backgroundColor: PRIMARY_COLOR,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
    marginRight: 8,
    marginLeft: 12,
  },
  followText: { color: "#fff", fontWeight: "600", fontSize: 13 },
  visitBtn: {
    borderColor: "#fff",
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 18,
    backgroundColor: "transparent",
    marginRight: 12,
  },
  visitText: { color: "#fff", fontSize: 12 },

  qTag: {
    marginLeft: 20,
    marginTop: 8,
    width: 100,
    backgroundColor: "rgba(255,255,255,0.14)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    zIndex: 20,
  },
  qTagText: {
    fontSize: 12,
    textAlign: "center",
    color: "#fff",
    opacity: 19,
    fontWeight: "600",
  },

  sideMenu: {
    position: "absolute",
    right: 12,
    top: "37%",
    alignItems: "center",
    zIndex: 20,
  },
  sideItem: {
    marginVertical: 10,
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
  },
  sideIcon: { width: 40, height: 40, tintColor: "#fff" },
  sideIconText: {
    color: "#fff",
    fontSize: 10,
    textAlign: "center",
    width: 48,
    fontWeight: "bold",
    marginTop: 10,
  },
  sideIconMore: { tintColor: "#fff" },

  chatArea: {
    position: "absolute",
    left: 12,
    height:height/3,
    right: 95,
    top: "50%",
    zIndex: 10,
  },
  messages: {
    paddingBottom: 20,
justifyContent:"flex-end",
   paddingTop: 6,
  },
  close: {
    fontSize: 25,
    fontWeight: "600",
    color: "#333",
    marginRight: 10,
  },
  chatBubble: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 8,
    padding: 12,
    alignSelf:"flex-start",
    marginBottom: 8,
    maxWidth: "90%",
  },
  orangeBubble: {
    backgroundColor: PRIMARY_COLOR,
    shadowColor: PRIMARY_COLOR,
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  orangeText: { color: "#fff", flexShrink: 1, fontWeight: "600" },

  chatText: { color: "#fff", fontSize: 13, opacity: 0.95 },

  serviceCard: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 8,
    padding: 12,
    width: "90%",
  },
  serviceHeader: { flexDirection: "row" },
  serviceAvatar: { width: 36, height: 36, borderRadius: 18, marginRight: 10 },
  serviceTitle: {
    fontWeight: "600",
    color: "#fff",
    marginBottom: 8,
    fontSize: 13,
    width: "80%",
  },
  serviceBody: {
    marginTop: 4,
  },

  tagsRow: { flexDirection: "row", justifyContent: "space-between" },
  tagPill: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#eee",
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginBottom: 8,
  },
  tagText: { fontSize: 12, color: "#fff" },

  viewMore: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
  },
  viewMoreText: { color: "#fff", fontSize: 12 },

  dropdownToggle: { marginTop: 4 },

  inputBar: {
    position: "absolute",
    width: "70%",
    left: 5,
    right: 12,
    bottom: 30,
    height: 54,
    borderRadius: 28,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    zIndex: 50,
  },
  toggleChat: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 80,
    height: 54,
    borderRadius: 28,
    zIndex: 50,
  },
  uploadBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  inputText: {
    backgroundColor: "rgba(255,255,255,0.18)",
    flex: 1,
    color: "#222",
    fontSize: 15,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 28,
    paddingLeft: 20,
  },
  thumbBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  thumbIcon: { width: 20, height: 20 },

  popupContainer: {
    position: "absolute",
    bottom: 80,
    left: 16,
    right: 16,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    zIndex: 60,
    elevation: 6,
  },
  popupText: {
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
    marginTop: 20,
  },
  businessCard: {
    backgroundColor: "#eee",
    padding: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  cardImage: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
  cardTitle: { fontWeight: "700", color: "#222" },
  cardTags: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  cardTag: {
    backgroundColor: "#cacacaa2",
    paddingHorizontal: 6,
    borderRadius: 6,
    marginRight: 6,
  },
  cardTag2: {
    paddingHorizontal: 6,
  },
  flag: { width: 20, height: 14, marginLeft: 6 },
  moneyIcon: { width: 20, height: 20 },

  tipText: { color: "#666", fontSize: 12, marginBottom: 10 },
  checkBtn: {
    backgroundColor: PRIMARY_COLOR,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  cardPopup: {
    position: "absolute",
    bottom: 160,
    width: "90%",
    alignSelf: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    zIndex: 70,
  },
  popupClose: { position: "absolute", right: 8, top: 8, zIndex: 99 },
  popupHeader: { flexDirection: "row", alignItems: "center" },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  name: { fontWeight: "700" },
  description: { color: "#666", fontSize: 12 },
  location: { color: "#999", fontSize: 12 },
  shareIcon: {
    width: 20,
    height: 20,
    color: "#fff",
    tintColor: "E0F4F3",
  },
});
export const replyScreenStyle=styles;