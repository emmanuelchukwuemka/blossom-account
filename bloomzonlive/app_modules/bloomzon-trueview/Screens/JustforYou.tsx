import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  SafeAreaView,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import CustomHeader from "../components/CustomHeader";

const liveData = [
  {
    tag: "Replay",
    id: "1",
    image: require("../assets/icons/pham.png"),
    text: "The swimset is very beautiful, but where the bones of the...",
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
{/* @deprecated JustforYou */}
const JustforYou = () => {
  const renderItem = ({ item }:{ item: any}) => (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        <Image source={item.image} style={styles.cardImage} />

        {/* Video Tag Overlay */}
        <View style={styles.videoTag}>
          <Ionicons name="play" size={12} color="#fff" />
          <Text style={styles.videoTagText}>00:22</Text>
        </View>
      </View>

      {/* Title/Caption */}
      <Text style={styles.cardTitle} numberOfLines={2}>
        {item.text}
      </Text>

      {/* User Info Row */}
      <View style={styles.userRow}>
        <Image
          source={require("../assets/icons/liana.png")} // replace with dynamic if available
          style={styles.avatar}
        />
        <Text style={styles.username}>Lorem ipsum</Text>
        <View style={styles.likes}>
          <Feather name="thumbs-up" size={14} color="#555" />
          <Text style={styles.likeCount}>4.6K</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView  style={styles.container}>
      <CustomHeader title="Just For You" />
      <FlatList
        data={liveData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView >
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  grid: {
    paddingBottom: 80,
    paddingTop: 80,
  },
  card: {
    flex: 1,
    margin: 5,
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

export default JustforYou;
