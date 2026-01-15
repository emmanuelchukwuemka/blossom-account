import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, Alert } from "react-native";
import { AntDesign, Feather, Ionicons } from "@expo/vector-icons";
import globStyle from "../../../glob/style";
import { Colors } from "../../../constants/Colors";
import { router } from "expo-router";

interface HeaderBarProps {
  title: string;
  color?:string
}
const HeaderBar: React.FC<HeaderBarProps> = ({ title,color }) => {
  const Color = color || Colors.black;

  return (<>
  <StatusBar barStyle={'light-content'} backgroundColor={Color} />
  <View style={styles.header}>
    <TouchableOpacity onPress={() => router.back()}>
      <Ionicons name="arrow-back" size={24} color={Colors.white} />
    </TouchableOpacity>
    <Text style={styles.title}>{title}</Text>
    <View style={[
        globStyle.flexItem,
        globStyle.alignCenter,
        globStyle.justifyEnd,
        {
            gap:10
        }
    ]}>
    <TouchableOpacity onPress={()=>{
      router.push("/bloomzon-reels/selectInterest");

    }}> 
      <AntDesign name="appstore-add" size={24} color={Colors.white} />
    </TouchableOpacity>
    <TouchableOpacity onPress={()=>{
      //create post
     Alert.alert("Comming soon","This module is on the way")
}}>
      <Feather name="plus-square" size={24} color={Colors.white} />
    </TouchableOpacity>
    </View>
  </View>
</>
);
}
const styles = StyleSheet.create({
  header: {
    height: 56,
    zIndex:999,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: "rgba(6, 6, 6, 0.77)",
  },
  title: { fontSize: 18, fontWeight: "bold" ,color:Colors.white},
});

export default HeaderBar;
