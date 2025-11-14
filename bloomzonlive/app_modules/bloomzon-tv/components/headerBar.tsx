import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

interface HeaderBarProps {
  title: string;
  onSearchTab:()=>void,
  onBack?:()=>void
}


const HeaderBar: React.FC<HeaderBarProps> = ({ title,onSearchTab,onBack}) => {
 return (
  <View style={styles.header}>
    <TouchableOpacity onPress={()=>onBack ? onBack():router.back()}>
      <Ionicons name="arrow-back" size={24} color="#000" />
    </TouchableOpacity>
    <Text style={styles.title}>{title}</Text>
    <TouchableOpacity onPress={()=>{
      onSearchTab()
    }}>
      <Ionicons name="search" size={24} color="#000" />
    </TouchableOpacity>
  </View>
)
}

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: "#A6E0DC",
  },
  title: { fontSize: 18, fontWeight: "bold" },
});

export default HeaderBar;
