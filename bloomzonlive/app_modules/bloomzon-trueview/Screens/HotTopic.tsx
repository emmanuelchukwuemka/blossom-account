import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  SafeAreaView,
} from "react-native";
import CustomHeader from "../components/CustomHeader";

const liveData = [
  {
    tag: "Replay",
    id: "1",
    image: require("../assets/images/Hair.png"),
  },
  {
    tag: "Upcoming Livestreams",
    id: "2",
    image: require("../assets/images/Tips.png"),
  },
  {
    id: "3",
    tag: "Replay",
    image: require("../assets/icons/Tips.png"),
  },
  {
    id: "4",
    tag: "Upcoming Livestreams",
    image: require("../assets/icons/Hair.png"),
  },
  {
    id: "5",
    tag: "Upcoming Livestreams",
    image: require("../assets/icons/Hair.png"),
  },
  {
    id: "6",
    tag: "Replay",
    image: require("../assets/icons/Tips.png"),
  },
  {
    id: "7",
    tag: "Upcoming Livestreams",
    image: require("../assets/icons/Tips.png"),
  },
  {
    id: "8",
    tag: "Replay",
    image: require("../assets/icons/Hair.png"),
  },
];

const HotTopic = () => {
  const renderItem = ({ item }:{ item: any}) => (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        <Image source={item.image} style={styles.cardImage} />
      </View>

      {/* Title/Caption */}
      <Text style={styles.cardTitle} numberOfLines={2}>
        {item.text}
      </Text>
      {/* User Info Row */}
    </View>
  );
  return (
    <SafeAreaView  style={styles.container}>
      <CustomHeader title="Hot Topics" />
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
  cardTitle: {
    fontSize: 12,
    marginTop: 6,
    fontWeight: "500",
    color: "#333",
  },
  avatar: {
    width: 20,
    height: 20,
    borderRadius: 12,
    marginRight: 6,
  },
});

export default HotTopic;
