import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import Feather from "@expo/vector-icons/Feather";
import UserReelsSkeleton from "./UserReelsListsSkeleton";
import { ReelUserProfile } from "../../types/reels.profile";
import { BloomzonReels } from "../types/reels.types";
import { bloomzonSellerAppApi } from "../../../configs/sellerAppApi";
import { getErrorMessage, parse } from "../../../logics/date";

interface Props {
  profile: ReelUserProfile;
  onReelPress?: (reel: BloomzonReels) => void;
  search:string
}

const { width } = Dimensions.get("window");
const ITEM_WIDTH = width / 3 ; // 2 items per row

const ReelsGrid: React.FC<Props> = ({ profile, onReelPress,search }) => {
  const [reels, setReels] = useState<BloomzonReels[]>([]);
const [error,setError]=useState<string>("");
  // Mock fetch function (replace with API later)
  const [loading,setLoading]=useState<boolean>(true);
  const token="";
  const fetchUserReels=async (userId:string)=>{
    try{
      setLoading(true);
      
setError("");

const res=await bloomzonSellerAppApi.get("/api/v1/reels/user-reels/"+userId,{
headers:{
    Authorization:`Bearer ${token}`
}
});
setReels(res.data.data);

}
    catch(Err:any){
setError(getErrorMessage(Err));
    }
    finally{
setLoading(false);
    }
  }

  useEffect(() => {
    fetchUserReels(profile.userId);
  }, [profile.userId]);


  const filteredReels=useMemo(()=>{
    return reels.filter((reel) => 
      reel.title.toLowerCase().includes(search.toLowerCase())
    );
  },[search,reels]);
  if(loading){
    return <UserReelsSkeleton/>
  }

  return (
    <FlatList
      data={[...filteredReels]}
      numColumns={3}
      scrollEnabled={false}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => {
        
        return(
        <TouchableOpacity
          style={styles.item}
          onPress={() => onReelPress && onReelPress(item)}
        >
          <ImageBackground
            source={{ uri: item.coverUrl }}
            style={styles.cover}
            resizeMode="cover"
          >
            <View style={styles.overlay}>
              <Text style={styles.title}>{item.title}</Text>
              <View style={{height:2}}/>
              <Text style={styles.views}>{parse(item.productIds)?.length} items</Text>
            </View>
          </ImageBackground>
        </TouchableOpacity>
      )
    }}
    />
  );
};

const formatNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(2) + "K";
  return num.toString();
};

const styles = StyleSheet.create({
  item: {
    width: ITEM_WIDTH,
    height: ITEM_WIDTH * 1.3,
    marginBottom: 3,
    padding:3
  },
  title:{
fontWeight:"bold",  
 color: "#fff",
    fontSize: 14,
  },
  cover: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.51)",
    paddingHorizontal: 6,
    paddingVertical: 13,
  },
  views: {
    color: "#fff",
    fontSize: 14,
  },
});

export default ReelsGrid;
