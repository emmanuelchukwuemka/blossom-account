import React from "react";
import { StyleSheet, View } from "react-native";

const TalentListItemSkeleton = () => {
  return (
    <View style={styles.container}>
      {/* Thumbnail Skeleton */}
      <View style={styles.thumbNailImage} />

      {/* Content Section */}
      <View style={styles.content}>
        {/* Title Skeleton */}
        <View style={styles.headingSkeleton} />

        {/* Date Skeleton */}
        <View style={styles.dateSkeleton} />
      </View>

      {/* Action Button Skeleton */}
      <View style={styles.actionSkeleton} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    borderRadius: 10,
    minHeight: 100,
    marginTop: 10,
    backgroundColor: "#FFFFFF",
    padding: 10,
  },
  thumbNailImage: {
    width: 130,
    height: 80,
    backgroundColor: "#E0E0E0", // Skeleton gray
    borderRadius: 10,
  },
  content: {
    flex: 1,
    marginLeft: 10,
  },
  headingSkeleton: {
    width: "70%",
    height: 20,
    backgroundColor: "#E0E0E0", // Skeleton gray
    marginBottom: 10,
    borderRadius: 5,
  },
  dateSkeleton: {
    width: "50%",
    height: 15,
    backgroundColor: "#E0E0E0", // Skeleton gray
    borderRadius: 5,
  },
  actionSkeleton: {
    width: 30,
    height: 30,
    backgroundColor: "#E0E0E0", // Skeleton gray
    borderRadius: 15,
  },
});

export default TalentListItemSkeleton;
