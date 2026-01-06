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
import useNavHeight from "bloomzonlive/hooks/useNavHeight";

const CustomHeader = ({
  title,
  backgroundColor = GENERAL,
  textColor = "#000",
}:{
  title: string;
  backgroundColor?: string;
  textColor?: string;
}) => {
const nav=useNavHeight();
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor }]}>
      {/* Status bar color */}
      <StatusBar backgroundColor={backgroundColor} barStyle="dark-content" />
      <View style={{height:nav}}/>

      <View style={[styles.headerContainer, { backgroundColor }]}>
        {/* Back Button */}
        <TouchableOpacity
          onPress={() =>router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={textColor} />
        </TouchableOpacity>

        {/* Title */}
        <Text style={[styles.title, { color: textColor }]} numberOfLines={1}>
          {title}
        </Text>

        {/* Spacer to balance layout */}
        <View style={{ width: 40 }} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    zIndex: 1000,
  },
  headerContainer: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    // elevation: 4,
    // shadowColor: "#000",
    // shadowOpacity: 0.2,
    // shadowOffset: { width: 0, height: 2 },
    // shadowRadius: 2,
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
});

export default CustomHeader;
