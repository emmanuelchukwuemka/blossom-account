import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import LiveScreenSkeletonCard from "../components/LiveStreamItemSkeleton";
import { getErrorMessage } from "../../../logics/date";
import { bloomzonlive_api } from "../../../configs/api";
import { TrueViewLiveSession, TrueViewStream } from "../types/trueview.types";
import { filter } from "lodash";
import { formatToCamelCase } from "../../../logics/lib";
import { router } from "expo-router";
import { Colors } from "bloomzonlive/constants/Colors";
import globStyle, { height } from "bloomzonlive/glob/style";

const liveData = [
  {
    id: "1",
    tag: "Upcoming Livestreams",
    image: require("../assets/icons/jogar.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "2",
    tag: "Replay",
    image: require("../assets/icons/greensuit.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "3",
    tag: "Replay",
    image: require("../assets/icons/mens-swag.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "4",
    tag: "Upcoming Livestreams",
    image: require("../assets/icons/BestT-Shirts.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "5",
    tag: "Upcoming Livestreams",
    image: require("../assets/icons/jogar.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "6",
    tag: "Replay",
    image: require("../assets/icons/greensuit.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "7",
    tag: "Upcoming Livestreams",
    image: require("../assets/icons/BestT-Shirts.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "8",
    tag: "Replay",
    image: require("../assets/icons/mens-swag.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "9",
    tag: "Upcoming Livestreams",
    image: require("../assets/icons/jogar.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },
  {
    id: "10",
    tag: "Upcoming Livestreams",
    image: require("../assets/icons/BestT-Shirts.png"),
    text: "wholesale sweet jogalsuits two piece 100%",
  },

  // Add more items similarly...
];
const LiveScreen = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<TrueViewLiveSession[]>([]);

  const [error,setError]=useState<string>("");

  const fetchData=async ()=>{
    try{
      setLoading(true)
const res=await bloomzonlive_api.get("/trueview/live/all")
if(res.data.data){
  setData(res.data.data||[]);
}
    }
    catch(err:any){
      setError(getErrorMessage(err));
    }
    finally{
      setLoading(false)
    }
  }
  useEffect(() => {
   fetchData();
  }, []);

  const filterData=async (label:string)=>{
  // normalize to lowercase and remove spaces
  const key = label.toLowerCase().replace(/\s+/g, "");

  switch (key) {
    case "hottopics":
      fetchData();
     console.log("🔥 This is Hot Topics section logic")
    case "newproduct":
      fetchData();

     console.log( "🆕 Showing New Products")
    case "evaluation":
      fetchData();

      console.log( "📊 Evaluation details here");
    case "q&alive":
      fetchData();

      console.log( "🎤 Welcome to Q&A Live")
    case "justforyou":
      fetchData();

      console.log( "💖 Content Just For You")
    default:
      console.log( "❓ Unknown section")
  
}
  }
  const renderItem = ({ item }: { item: TrueViewLiveSession }) => (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.imageWrapper}
        onPress={() => {
          // ("LiveChat" as never,{item});
          router.push({
            pathname:"/bloomzon-trueview/LiveChat",
            params:{item:JSON.stringify(item)}
          });
      
      }}
      >
        <Image source={{uri:item.coverUrl}} style={styles.cardImage} />
        <View
          style={[
            styles.tag,
            item.videoUrl ? styles.replay : styles.upcoming,
          ]}
        >
          <Text style={styles.tagText}>{item.videoUrl ? "Replay":"Upcomming"}</Text>
        </View>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardTitle}>{item.description}</Text>

      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Filters */}
      <ScrollView
        contentContainerStyle={{ justifyContent: "center" }}
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        style={styles.filterTabs}
      >
        {[
          "Hot Topics",
          "New Product",
          "Evaluation",
          "Q&A Live",
          "Just for you",
        ].map((label, idx) => (
          <TouchableOpacity onPress={()=>{
            filterData(formatToCamelCase(label).toLowerCase())
          }} key={idx} style={styles.filterBtn}>
            <Text>{label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

{error && !loading && <Text style={{width:"100%",color:"#444",padding:30,textAlign:"center"}}>{error}</Text>}
{data.length===0 && !loading && <View style={[{flex:1,backgroundColor:Colors.white,paddingBottom:10},globStyle.flexItem,globStyle.alignCenter,globStyle.justifyCenter]}><Text style={{width:"100%",color:"#444",padding:30,textAlign:"center"}}>Nobody is live on trueview come back later</Text></View>}
      {/* Grid */}
      {loading ? (
        <FlatList
          data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
          renderItem={() => <LiveScreenSkeletonCard />}
          keyExtractor={(item, index) => index.toString()}
          numColumns={2}
          contentContainerStyle={styles.grid}
        />
      ) : (
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => item?.id?.toString()}
          numColumns={2}
          contentContainerStyle={styles.grid}
          onRefresh={()=>{
            filterData("hottopics")
          }}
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
  },
  filterTabs: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 10,
  },
  filterBtn: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 10,
    margin: 4,
  },
  grid: { paddingBottom: 80 },
  card: {
    maxWidth:"48%",
    flex: 1,
    margin: 5,
    backgroundColor: "#fff",
  },
  cardImage: { width: "100%", height: 200, borderRadius: 10 },
  tag: {
    position: "absolute",
    top: 10,
    left: 10,
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 6,
  },
  replay: { backgroundColor: "#F7931E" },
  upcoming: { backgroundColor: "#41CCC7" },
  tagText: { fontSize: 10, color: "#fff" },
  cardTitle: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: "500",
  },
  imageWrapper: {},
});
export default LiveScreen;
