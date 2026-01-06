import React from "react";
import { FlatList, View } from "react-native";
import { Dimensions, StyleSheet } from "react-native";
import SkeletonLoader from "../../../utils/skeleton";


const { width } = Dimensions.get("window");
const ITEM_WIDTH = width / 2; //2 items per row
const UserReelsSkeleton:React.FC = () => {
  return (<View style={styles.reelsGrid}>
    {[...Array(6)].map((_, index) => (
                  <SkeletonLoader key={index} style={styles.reelBox} />
                ))}
                </View>
  );
};

const styles = StyleSheet.create({
  item: {
    width: ITEM_WIDTH  ,
    height: ITEM_WIDTH * 1.3,
    marginBottom: 3,
  },
    reelsGrid: {
padding:5,
width:width,
    marginTop: 30,
    gap:1,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  reelBox: {
    width: (width - 40) / 3,
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
  },
});


export default UserReelsSkeleton