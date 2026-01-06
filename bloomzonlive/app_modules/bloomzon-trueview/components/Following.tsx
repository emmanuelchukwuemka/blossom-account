import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import FollowingSkeletonCard from "./FolowingStreamCardSkeleton";
import { bloomzonlive_api } from "../../../configs/api";
import { TrueViewStream } from "../types/trueview.types";
import useUser from "../../../hooks/useUser";
import { height } from "../../../glob/style";
import { getErrorMessage, truncateString } from "../../../logics/date";
import { sortObjectsByDate2 } from "../../../logics/lib";
import { router } from "expo-router";

const liveData = [
  {
    tag: "Replay",
    id: "1",
    image: require("../assets/icons/pham.png"),
    text: "The swimset is very beautiful, but where the bones of the...",
    screen: "ReplayScreen",
  },
  {
    tag: "Upcoming Livestreams",
    id: "2",
    image: require("../assets/icons/liana.png"),
    text: "I ordered a pot with wooden legs, and came the stand for a...",
  },
  {
    id: "3",
    tag: "Replay",
    image: require("../assets/icons/liana.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "4",
    tag: "Upcoming Livestreams",
    image: require("../assets/icons/jacek.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "5",
    tag: "Upcoming Livestreams",
    image: require("../assets/icons/pham.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "6",
    tag: "Replay",
    image: require("../assets/icons/liana.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "7",
    tag: "Upcoming Livestreams",
    image: require("../assets/icons/liana.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "8",
    tag: "Replay",
    image: require("../assets/icons/jacek.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
];

const Following = ({refreshing}:{refreshing:boolean}) => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<TrueViewStream[]>([]);
  const [error,setError]=useState<string>("")
const {user}=useUser();
const userId=user?.id;


useEffect(()=>{
if(refreshing)fetchData();
},[refreshing])
const fetchData =async () => {
  try{
    console.log("fetching data...");
setLoading(true);
const res=await bloomzonlive_api.get("/trueview/following/"+userId);
if(res?.data?.data)setData(sortObjectsByDate2(res.data.data||[],"createdAt"));
  }
  catch(err:any){
    setError(getErrorMessage(err))
    console.log(err);
  }
  finally{
    setLoading(false);
  }
}

 // Simulate API call
    // setTimeout(() => {
    //   setData(liveData); // replace with your fetched data
    //   setLoading(false);
    // }, 2000);
  useEffect(() => {
   fetchData();
  }, []);

  const renderItem = ({ item }: { item: TrueViewStream }) => (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.imageWrapper}
        onPress={() => {
          router.push({
           pathname:"/bloomzon-trueview/live-streaming",
           params:{item:JSON.stringify(item)}
        })
        }}
      >
        <Image source={{uri:item.coverUrl}} style={styles.cardImage} />

        {/* Video Tag Overlay */}
        <View style={styles.videoTag}>
          <Ionicons name="play" size={12} color="#fff" />
          <Text style={styles.videoTagText}>{item.duration ? item.duration:"00:00"}</Text>
        </View>
      </TouchableOpacity>

      <Text style={styles.cardTitle} numberOfLines={2}>
        {item.title}
      </Text>

      <View style={styles.userRow}>
       {item.profile?.profilePicture && <Image
          source={{uri:item.profile?.profilePicture||""}}
          style={styles.avatar}
        />}
        <Text style={styles.username}>{truncateString(item?.profile?.fullName  || item.description ||"", 45)}</Text>
        <View style={styles.likes}>
          <Feather name="thumbs-up" size={14} color="#555" />
          <Text style={styles.likeCount}>{item.likesCount}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {error && !loading &&<Text style={{padding:10,color:"red",textAlign:"center"}}>{error}</Text>}

      {loading ? (
        <FlatList
          data={[1, 2, 3, 4]}
          renderItem={() => <FollowingSkeletonCard />}
          keyExtractor={(item, index) => index.toString()}
          numColumns={2}
          contentContainerStyle={styles.grid}
        />
      ) : (
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
    minHeight:height
  },
  grid: {
    paddingBottom: 80,
  },
  card: {
    flex: 1,
    margin: 5,
    maxWidth:"48%",
    backgroundColor: "#fff",
  },
  imageWrapper: {
    position: "relative",
  },
  cardImage: {
    width: "100%",
    height: 200,
    borderRadius: 10,
  },
  videoTag: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  videoTagText: {
    color: "#fff",
    fontSize: 10,
    marginLeft: 4,
  },
  cardTitle: {
    fontSize: 12,
    marginTop: 6,
    fontWeight: "500",
    color: "#333",
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 6,
  },
  username: {
    fontSize: 12,
    fontWeight: "500",
    color: "#333",
    flex: 1,
  },
  likes: {
    flexDirection: "row",
    alignItems: "center",
  },
  likeCount: {
    fontSize: 12,
    marginLeft: 4,
    color: "#555",
  },
});

export default Following;
