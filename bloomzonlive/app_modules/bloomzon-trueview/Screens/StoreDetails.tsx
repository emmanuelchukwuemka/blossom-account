import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
    ScrollView,
  Share,
  Alert,
  ActivityIndicator,
  Pressable
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import Entypo from "@expo/vector-icons/Entypo";
const { width } = Dimensions.get("window");
import { GENERAL, PRIMARY_COLOR, TEAL } from "../constant/colors";
import { TrueViewStream } from "../types/trueview.types";
import { ReelUserProfile } from "../../types/reels.profile";
import { Colors } from "../../../constants/Colors";
import useUser from "../../../hooks/useUser";
import { bloomzonSellerAppApi } from "../../../configs/sellerAppApi";
import { getErrorMessage, parse } from "../../../logics/date";
import { bloomzonlive_api } from "../../../configs/api";
import { Store } from "../../types/product.interface";
import { formatToCamelCase } from "../../../logics/lib";
import { router, useLocalSearchParams } from "expo-router";

export default function StoreDetails() {
  const [follow, setFollow] = useState(true);
  const [like, setLike] = useState(true);
const params=useLocalSearchParams();
  const { item, video } = params ? { item: parse(params.item) as Store, video: parse(params.video) as TrueViewStream } : { item: undefined, video: undefined };
        const [loading,setLoading]=useState<boolean>(false);
          const [following,setFollowing] = useState<boolean>(false);
          const [profile,setProfile]=useState<ReelUserProfile>();
      const textColor=Colors.white;
    const [data,setData]=useState<TrueViewStream[]>([]);
    const [error,setError]=useState<string>("")
    const fetchData =async () => {
      try{
        console.log("fetching data...");
    setLoading(true);
    const res=await bloomzonlive_api.get("/trueview/seller/"+video.userId);
    if(res?.data?.data)setData(res.data.data);
      }
      catch(err:any){
        setError(getErrorMessage(err))
        console.log(err);
      }
      finally{
        setLoading(false);
      }
    }
      const [followLoading,setFollowLoading]=useState<boolean>(false);
      const {user,token}=useUser();
          const handleFollow = async () => {
              try{
                  setFollowLoading(true);
                    console.log({
                          followingId:video.userId,
      followerId:user?.id
                      })
      
                  if(!following){
                    console.log("following user");
      const res=await bloomzonSellerAppApi.post("/api/v1/reels/follow-page",{
      followingId:item.vendor_id,
      followerId:user?.id
      },{
          headers:{
              "Content-Type":"application/json",
              "Authorization":`Bearer ${token}`
          }
      });
                  }
                  else{
      const res=await bloomzonSellerAppApi.post("/api/v1/reels/unfollow-page",{
      followingId:video.userId.toString(),
      followerId:user?.id.toString()
      },{
          headers:{
              "Content-Type":"application/json",
              "Authorization":`Bearer ${token}`
          }
      });
                  }
              setFollowing(!following);
      
              }
              catch(err:any){
                  console.log(getErrorMessage(err));
      Alert.alert(getErrorMessage(err));
              }
              finally{
      setFollowLoading(false);
              }
          }
      const fetchSellerProfile=async ()=>{
          try{
      const res=await bloomzonSellerAppApi.get("/api/v1/reels/profile/"+video.userId);
      if(res.data.data){
          setProfile(res.data.data)
      }
      // this the person that owns the item
          }
          catch(err:any){
      console.log(err)
          }
          finally{
      setLoading(false);
          }
      }
      
      const [checkingStatus,setCheckingStatus]=useState<{status:"loading"|boolean,checked:boolean}>({
          status:false,
          checked:false
      });
      
      const checkFollowStatus=async ()=>{
          try{
              console.log("checking follow status...")
              if(checkingStatus.checked)return
      setCheckingStatus((prev)=>({...prev,status:'loading'}));
      const res=await bloomzonSellerAppApi.get("/api/v1/reels/check-follow-status/"+user?.id+"/"+video.userId);
      console.log(res.data);
      setFollowing(res?.data?.data?.isFollowing ? true:false);
      setCheckingStatus({status:false,checked:true});
      
          }
          catch(err:any){
      setCheckingStatus({status:false,checked:false});
              console.log("checking follow status err:",getErrorMessage(err),err)
          }
          finally{
      // setCheckingStatus({status:false,checked:false})
          }
      }
      
      useEffect(()=>{
      if(item){
          fetchSellerProfile();
      }
      
      },[item]);
      useEffect(()=>{
      if(item){
          checkFollowStatus()
      }
      },[item])
  
  const backgroundColor = GENERAL;

  const onShare = async () => {
    try {
      await Share.share({
        message: "Check out this app: TrueView",
        url: "https://bloomzon.come/@"+formatToCamelCase(item.name),
        title: "TrueView",
      });
    } catch (error) {
      console.warn("Share error", error);
    }
  };

  useEffect(()=>{
fetchData();

  },[])

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.profileRow}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Image source={{uri:item.metadata.picture}} style={styles.avatar} />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.sub}>{item.address}</Text>
          </View>
        </View>

        {following ? (
          <TouchableOpacity
            onPress={() => handleFollow()}
            style={styles.followBtn}
          >
            <Text style={styles.followText}>Follow</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => handleFollow()}
            style={styles.unFollowBtn}
          >
            <Text style={styles.followText}>Following</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.statsCard}>
        <TouchableOpacity style={styles.statItem}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Following</Text>
        </TouchableOpacity>
        <TouchableOpacity
          // onPress={() => navigation.navigate("Followers")}
          style={styles.statItem}
        >
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.statItem}>
          <Text style={styles.statNumber}>{data.length}</Text>
          <Text style={styles.statLabel}>Posts</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderPost = ({ item }:{item:TrueViewStream}) => {
    return (
      <Pressable style={styles.card} onPress={()=>{
// (navigation.navigate as any)("ReplayScreen",{item});
if(!item){
  return
}
router.push({
  pathname:"/(tabs)/bloomzon-trueview-replay",
  params:{item:JSON.stringify(item)}
});
      }}>
        <Text style={styles.postDate}>{item.date}</Text>

        <Image
          source={{uri:item.coverUrl}}
          style={styles.postImage}
          resizeMode="cover"
        />

        {/* {item.product && (
          <View style={styles.productChip}>
            <Image source={item.product.thumb} style={styles.productThumb} />
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.productTitle}>{item.product.title}</Text>
              <Text style={styles.productPrice}>{item.product.price}</Text>
            </View>
          </View>
        )} */}

        {item.videoUrl && (
          <View style={styles.playOverlay}>
            <View style={styles.playCircle}>
              <Ionicons name="play" size={28} color="#fff" />
            </View>
          </View>
        )}

        <View style={styles.cardFooter}>
          <TouchableOpacity>
            <Text style={styles.originalText}>view </Text>
          </TouchableOpacity>

          <View style={styles.footerRight}>
            <View style={styles.footerItem}>
              {like ? (
                <TouchableOpacity onPress={() => setLike(!like)}>
                  <Feather name="thumbs-up" size={16} color="#777" />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity onPress={() => setLike(!like)}>
                  <Entypo name="thumbs-up" size={16} color={PRIMARY_COLOR} />
                </TouchableOpacity>
              )}
              <Text style={styles.footerCount}>{item.likesCount}</Text>
            </View>
            <TouchableOpacity style={styles.footerItem}>
              <Feather name="message-circle" size={16} color="#777" />
              <Text style={styles.footerCount}>{item.commentsCount}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onShare} style={styles.shareSmall}>
              <Feather name="share-2" size={16} color="#777" />
            </TouchableOpacity>
          </View>
        </View>

        {/* {item.hashtags && (
          <View style={styles.hashRow}>
            {item.hashtags.map((h:any) => (
              <Text key={h} style={styles.hashText}>
                {h}
              </Text>
            ))}
          </View>
        )} */}
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <SafeAreaView style={[styles.safeArea, { backgroundColor }]}>
        {/* Status bar color */}
        <StatusBar barStyle="dark-content" backgroundColor={GENERAL} />
        {/* fixed top bar */}
        <View style={[styles.headerContainer, { backgroundColor }]}>
          {/* Back Button */}
          <TouchableOpacity
            onPress={() =>{
             router.back();
            }}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={"#000"} />
          </TouchableOpacity>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <TouchableOpacity style={styles.iconBtn}>
              <Feather name="help-circle" size={20} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity onPress={onShare} style={styles.iconBtn}>
              <Feather name="share-2" size={20} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Feather name="more-vertical" size={20} color="#000" />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {renderHeader()}
{loading && <View style={{padding:30}}><ActivityIndicator color={'black'}/></View>}
{error && <View style={{}}><Text style={{color:"red",textAlign:"center"}}>{error}</Text></View>}
        <FlatList
          data={data}
          keyExtractor={(i) => i.id}
          renderItem={renderPost}
          scrollEnabled={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 12 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const CARD_BG = "#fff";
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: GENERAL },
  safeArea: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  backButton:{

  },
  headerContainer: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 12,
    paddingHorizontal: 12,
    backgroundColor: GENERAL,
  },
  // headerTopFixed: {
  //   position: "absolute",
  //   top: 0,
  //   left: 0,
  //   right: 0,
  //   zIndex: 100,
  //   backgroundColor: GENERAL,
  // },
  // headerTop: {
  //   flexDirection: "row",
  //   justifyContent: "space-between",
  //   alignItems: "center",
  //   marginBottom: 6,
  //   marginTop: 45,
  //   height: 56,
  // },
  iconBtn: {
    padding: 6,
    marginLeft: 6,
  },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: "#fff",
  },
  name: { fontSize: 18, fontWeight: "700" },
  sub: { color: "#666", marginTop: 2 },

  followBtn: {
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 18,
    width: 100,
    alignItems: "center",
  },
  unFollowBtn: {
    backgroundColor: TEAL,
    borderColor: CARD_BG,
    borderWidth: 1.5,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 18,
    width: 100,
    alignItems: "center",
  },
  followText: { color: "#fff", fontWeight: "700" },

  statsCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginTop: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRightWidth: 1,
    borderRightColor: "#eee",
  },
  statNumber: { fontWeight: "700", fontSize: 16 },
  statLabel: { color: "#666", marginTop: 4 },

  card: {
    backgroundColor: CARD_BG,
    borderRadius: 8,
    marginBottom: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.05)",
    elevation: 1,
  },
  postDate: {
    color: "#999",
    fontSize: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  postImage: {
    width: width - 32,
    height: (width - 32) * 0.6,
    backgroundColor: "#ddd",
  },

  productChip: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fafafa",
    padding: 8,
  },
  productThumb: { width: 42, height: 42, borderRadius: 6 },
  productTitle: { fontSize: 13, fontWeight: "600", color: "#333" },
  productPrice: { color: PRIMARY_COLOR, marginTop: 4, fontWeight: "700" },

  playOverlay: {
    position: "absolute",
    top: 100,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  playCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },

  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: "space-between",
  },
  originalText: { color: "#999" },
  footerRight: { flexDirection: "row", alignItems: "center" },
  footerItem: { flexDirection: "row", alignItems: "center", marginLeft: 10 },
  footerCount: { marginLeft: 6, color: "#777" },
  shareSmall: { marginLeft: 10 },

  hashRow: { paddingHorizontal: 12, paddingBottom: 12 },
  hashText: { color: "#4fc3c3", marginRight: 8 },
});
