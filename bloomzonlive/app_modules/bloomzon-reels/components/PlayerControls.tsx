import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import Slider from "@react-native-community/slider";
import { Ionicons } from "@expo/vector-icons";
import { height, statusBarHeight } from "../../../glob/style";

interface VideoControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  progress: number;          // current time in seconds
  duration: number;          // total video duration in seconds
  onSeek: (value: number) => void;
}

const VideoControls: React.FC<VideoControlsProps> = ({
  isPlaying,
  onPlayPause,
  isMuted,
  onToggleMute,
  progress,
  duration,
  onSeek,
}) => {
  // console.log({progress});
  // small helper to convert seconds to mm:ss
  const toTimeString = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.roundBtn} onPress={onPlayPause}>
        <Ionicons
          name={isPlaying ? "pause" : "play"}
          size={30}
          color="#fff"
        />
      </TouchableOpacity>

      <Slider
        style={{ flex: 1, marginHorizontal: 10 }}
        minimumValue={0}
        maximumValue={duration}
        value={progress}
        //  onValueChange={(val)=>{
        //   // console.log("value change");
        //   onSeek;
        //   console.log(val)
        //  }}
          onSlidingComplete={(val)=>{
            onSeek(val)
          }} // Add this
        minimumTrackTintColor="#FFFFFF"
        maximumTrackTintColor="#8E8E8E"
        thumbTintColor="#FFFFFF"
      />

      <Text style={styles.timeText}>{toTimeString(progress)}</Text>

      <TouchableOpacity style={styles.roundBtn} onPress={onToggleMute}>
        <Ionicons
          name={isMuted ? "volume-mute" : "volume-high"}
          size={30}
          color="#fff"
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 8,
    paddingBottom:40,
    flexDirection: "row",
    borderRadius:10,
    alignItems: "center",
    zIndex:99999,
    gap:5,
    backgroundColor: "rgba(255, 255, 255, 0)",
  },
  roundBtn: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 44 / 2,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  timeText: {
    color: "#fff",
    fontSize: 12,
    marginLeft: 6,
  },
});

export default VideoControls;
