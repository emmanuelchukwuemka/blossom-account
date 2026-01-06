import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
    StatusBar,
    SafeAreaView
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { GENERAL } from "../constant/colors";
import { router } from "expo-router";

const CustomHeader2 = ({
  title,
  backgroundColor = GENERAL,
  textColor = "#000",
}:{
  title: string;
  backgroundColor?: string;
  textColor?: string;
}) => {

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor }]}>
      {/* Status bar color */}
      <StatusBar backgroundColor={backgroundColor} barStyle="dark-content" />

      <View style={[styles.headerContainer, { backgroundColor }]}>
        {/* Spacer to balance layout */}
        <View style={{ width: 40 }} />

        {/* Title */}
        <Text style={[styles.title, { color: textColor }]} numberOfLines={1}>
          {title}
        </Text>

        {/* Cancel Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles?.topIcon as never}
        >
          <Ionicons name="close" size={25} color="#000" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  headerContainer: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 2,
  },
  backButton: {
    width: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
  },
  topIcon:{
    
  }
});

export default CustomHeader2;
