import React, { useState } from "react";
import { View, TouchableOpacity, Image, StyleSheet, Dimensions } from "react-native";
import { WebView } from "react-native-webview";

const { width } = Dimensions.get("window");

const ProductVideoPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <View style={styles.container}>
      {isPlaying ? (
        // YouTube Player
        <View style={styles.videoContainer}>
          <WebView
            style={styles.webview}
            javaScriptEnabled
            domStorageEnabled
            source={{
              uri: "https://www.youtube.com/watch?v=q0aFOxT6TNw",
            }}
          />
        </View>
      ) : (
        // Thumbnail Preview with Play Button
        <TouchableOpacity style={styles.thumbnailContainer} onPress={() => setIsPlaying(true)}>
          <Image
            source={require("./assets/thumbnail.jpg")} 
            style={styles.thumbnail}
            resizeMode="cover"
          />
          <View style={styles.playButtonOverlay}>
            <View style={styles.playButton} />
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    height: 300,
  },
  thumbnailContainer: {
    width: width * 0.9,
    height: 250,
    borderRadius: 10,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#000",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  playButtonOverlay: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
  },
  playButton: {
    width: 0,
    height: 0,
    borderLeftWidth: 30,
    borderTopWidth: 20,
    borderBottomWidth: 20,
    borderLeftColor: "white",
    borderTopColor: "transparent",
    borderBottomColor: "transparent",
  },
  videoContainer: {
    width: width * 0.9,
    height: 250,
    borderRadius: 10,
    overflow: "hidden",
  },
  webview: {
    flex: 1,
  },
});
export default ProductVideoPlayer;