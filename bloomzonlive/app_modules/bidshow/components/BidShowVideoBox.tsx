import React from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import Video from "react-native-video";

interface Props {
  videoUrl?: string;
}

const BidShowVideoBox: React.FC<Props> = ({ videoUrl }) => {
  if (!videoUrl)
    return (
      <View style={[styles.box, { display:"flex",justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator color="#fff" />
      </View>
    );

  return (
    <View style={styles.box}>
      <Video
        source={{ uri: videoUrl }}
        style={{ width: "100%", height: "100%", borderRadius: 12 }}
        resizeMode="cover"
        muted
        repeat
      />
    </View>
  );
};

export default BidShowVideoBox;

const styles = StyleSheet.create({
  box: {
    width: 100,
    height: 130,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.1)",
  },
});
