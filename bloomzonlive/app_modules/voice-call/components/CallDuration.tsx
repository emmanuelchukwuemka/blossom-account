import { View, Text, StyleSheet } from "react-native";
import React from "react";

const formatTime = (sec: number): string => {
  const hours = Math.floor(sec / 3600);
  const minutes = Math.floor((sec % 3600) / 60);
  const seconds = sec % 60;

  if (hours > 0) {
    // h:mm:ss
    return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  }
  // mm:ss
  return `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
};

const CallDuration: React.FC<{ sec: number }> = ({ sec }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{formatTime(sec)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 4,
  },
  text: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
    textAlign: "center",
  },
});

export default CallDuration;
