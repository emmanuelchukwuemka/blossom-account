import { View, StyleSheet } from "react-native";
import React from "react";
import Skeleton from "../../../utils/skeleton";

const LiveScreenSkeletonCard = () => {
  return (
    <View style={styles.card}>
      {/* Image placeholder */}
      <Skeleton style={styles.cardImage} />

      {/* Tag placeholder */}
      <View style={styles.tag}>
        <Skeleton style={styles.tagText} />
      </View>

      {/* Title placeholder */}
      <Skeleton style={styles.cardTitle} />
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
  tag: {
    position: "absolute",
    top: 10,
    left: 10,
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 6,
  },
  tagText: {
    width: 40,
    height: 12,
    borderRadius: 6,
  },
  cardTitle: {
    width: "70%",
    height: 14,
    borderRadius: 6,
    marginTop: 6,
  },
});

export default LiveScreenSkeletonCard;
