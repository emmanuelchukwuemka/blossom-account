import { View, StyleSheet } from "react-native";
import React from "react";
import Skeleton from "../../../utils/skeleton"; // your skeleton util
import { Ionicons, Feather } from "@expo/vector-icons";

const FollowingSkeletonCard = () => {
  return (
    <View style={styles.card}>
      {/* Image placeholder */}
      <Skeleton style={styles.cardImage} />

      {/* Video tag */}
      <View style={styles.videoTag}>
        <Ionicons name="play" size={12} color="#fff" />
        <Skeleton style={styles.videoTagSkeleton} />
      </View>

      {/* Title placeholder */}
      <Skeleton style={styles.cardTitle} />

      {/* User row */}
      <View style={styles.userRow}>
        <Skeleton style={styles.avatar} />
        <Skeleton style={styles.username} />
        <View style={styles.likes}>
          <Feather name="thumbs-up" size={14} color="#ccc" />
          <Skeleton style={styles.likeCount} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 5,
    backgroundColor: "#fff",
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
    backgroundColor: "rgba(0,0,0,0.1)",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  videoTagSkeleton: {
    width: 30,
    height: 10,
    borderRadius: 6,
    marginLeft: 4,
  },
  cardTitle: {
    width: "70%",
    height: 14,
    borderRadius: 6,
    marginTop: 6,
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
    flex: 1,
    height: 12,
    borderRadius: 6,
  },
  likes: {
    flexDirection: "row",
    alignItems: "center",
  },
  likeCount: {
    width: 20,
    height: 12,
    borderRadius: 6,
    marginLeft: 4,
  },
});

export default FollowingSkeletonCard;
