import { useState } from "react";
import Following from "../components/Following";
import LiveScreen from "./LiveScreen";
import { Ionicons } from "@expo/vector-icons";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  RefreshControl,
  FlatList,
  StatusBar,
} from "react-native";
import Header from "../components/Header";
import { GENERAL, PRIMARY_COLOR } from "../constant/colors";
import Icon from "react-native-vector-icons/FontAwesome";
import Inspiration from "../components/Inspiration";
import useNavHeight from "bloomzonlive/hooks/useNavHeight";
import SearchInputDefault from "bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault";
import { Colors } from "bloomzonlive/constants/Colors";

const TrueViewScreen = () => {
  const [selectedTab, setSelectedTab] = useState("Inspiration");
    const [refreshing, setRefreshing] = useState(false);
  const h=useNavHeight();
  const onRefresh = () => {
    setRefreshing(true);

    // Simulate a network request
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };


  return (<View 
  style={{
     backgroundColor: GENERAL,
     flex:1
  }}>
     <StatusBar backgroundColor={GENERAL} barStyle="light-content" />
          <View style={{height:h}}/>
       {/* Search Header */}
       <View style={{padding:10}}>

      <SearchInputDefault />
       </View>
    

    <FlatList 
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#000"
        />
      }

      style={styles.container}
      showsVerticalScrollIndicator={false}
      data={[1]}
      renderItem={()=>{
return(
  <>
  
 
      {/* Tabs */}
      <View style={styles.categories}>
        <TouchableOpacity onPress={() => setSelectedTab("Inspiration")}>
          <Text
            style={[
              styles.categoryText,
              selectedTab === "Inspiration" && styles.activeTab,
            ]}
          >
            Inspiration
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setSelectedTab("Following")}>
          <Text
            style={[
              styles.categoryText,
              selectedTab === "Following" && styles.activeTab,
            ]}
          >
            Following
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setSelectedTab("LiveScreen")}>
          <Text
            style={[
              styles.categoryText,
              selectedTab === "LiveScreen" && styles.activeTab,
            ]}
          >
            Live
          </Text>
        </TouchableOpacity>
      </View>

      {/* Show Following Component */}
      {!refreshing ? selectedTab === "Following" ? (
        <Following refreshing={refreshing} />
      ) : selectedTab === "LiveScreen" ? (
        <LiveScreen />
      ) : (
       <Inspiration/>
      ):<View style={{flex:1,backgroundColor:"white"}}></View>}
</>
)
      }}
    />
  </View>
  
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 
    Colors.white
   },
  searchInput: {
    marginTop: 15,
  },
  icon: {
    marginHorizontal: 5,
  },
  categories: {
    flexDirection: "row",
    marginTop: 15,
    backgroundColor: "#fff",
    padding: 16,
  },
  categoryText: {
    fontWeight: "600",
    color: "#333",
    marginRight: 25,
    marginBottom: 5,
  },
  activeTab: {
    color: PRIMARY_COLOR,
    borderBottomWidth: 2,
    borderBottomColor: PRIMARY_COLOR,
    borderBottomEndRadius: 100,
    borderBottomStartRadius: 100,
  },
  section: { marginBottom: 10, backgroundColor: "#fff", paddingLeft: 16 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between" },
  sectionTitle: {
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 10,
    marginTop: 10,
  },
  folloImage:{

  },
  chevron: {
    marginTop: 15,
    marginRight: 15,
  },
  hotTopicCard: {
    marginRight: 10,
    marginBottom: 20,
  },
  topicImage: {
    borderRadius: 8,
    width: 170,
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
  cardText: { marginTop: 5, fontSize: 12 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  // gridItem: {
  //   width: "48%",
  //   marginBottom: 10,
  // },
  // gridImage: {
  //   width: "100%",
  //   height: 150,
  //   borderRadius: 8,
  // },
  justForYouCard: {
    marginBottom: 12,
    // width: 200,
    // position: "relative",
    marginRight: 10,
  },
  justImage: {
    width: 170,
    height: 250,
    borderRadius: 10,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 7,
    justifyContent: "space-between",
  },
  userRow1: {
    flexDirection: "row",
  },
  userRow2: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  userTextCon: {
    width: 170,
    fontSize: 10,
    marginTop: 5,
  },
  userText: {
    fontSize: 12,
  },
  likes: {
    flexDirection: "row",
    alignItems: "center",
  },
  likeCount: {
    marginLeft: 4,
    fontSize: 12,
    color: "#555",
  },
  followCard: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    justifyContent: "space-between",
  },
  avatar: {
    width: 20,
    height: 20,
    borderRadius: 30,
    marginRight: 10,
  },
  username: { fontWeight: "600" },
  bio: { fontSize: 12, color: "#777" },
});

export default TrueViewScreen;
