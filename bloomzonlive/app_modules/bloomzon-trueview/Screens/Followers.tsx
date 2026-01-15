import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import { GENERAL, PRIMARY_COLOR, TEAL } from "../constant/colors";
import { Feather, Ionicons } from "@expo/vector-icons";

const personalitiesData = [
  { id: "1", name: "Janalam", followers: 90, followed: false },
  { id: "2", name: "Janalam", followers: 104, followed: false },
  { id: "3", name: "Janalam", followers: 23, followed: false },
  { id: "4", name: "Janalam", followers: 43, followed: false },
  { id: "5", name: "Janalam", followers: 90, followed: true },
  { id: "6", name: "Janalam", followers: 86, followed: false },
  { id: "7", name: "Janalam", followers: 54, followed: false },
  { id: "8", name: "Janalam", followers: 90, followed: false },
  { id: "9", name: "Janalam", followers: 12, followed: false },
  { id: "10", name: "Janalam", followers: 99, followed: false },
  { id: "11", name: "Janalam", followers: 104, followed: false },
];

export default function Followers({ navigation }:any) {
  const [activeTab, setActiveTab] = useState("Personalities");

  const renderPersonalityItem = ({ item }:{item:any}) => (
    <View style={styles.personalityItem}>
      <Image
        source={require("../assets/icons/liana.png")}
        style={styles.avatar}
      />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.count}>{item.followers} Followers</Text>
      </View>
      <TouchableOpacity
        style={item.followed ? styles.followingBtn : styles.followBtn}
      >
        <Text style={styles.btnText}>
          {item.followed ? "Following" : "Follow"}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* fixed top bar */}
      <View style={[styles.headerTop, styles.headerTopFixed]}>
        <TouchableOpacity
          onPress={() => navigation?.goBack?.()}
          style={styles.iconBtn}
        >
          <Ionicons name="arrow-back" size={22} color="#000" />
        </TouchableOpacity>
        <View>
          <Text style={styles.header}>Followers</Text>
        </View>
        <TouchableOpacity style={styles.iconImg}>
          <Image source={require("../assets/icons/add-user2.png")} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity onPress={() => setActiveTab("Personalities")}>
          <Text
            style={[
              styles.tabText,
              activeTab === "Personalities" && styles.activeTab,
            ]}
          >
            Personalities
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveTab("Hashtags")}>
          <Text
            style={[
              styles.tabText,
              activeTab === "Hashtags" && styles.activeTab,
            ]}
          >
            Hashtags
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
        {activeTab === "Personalities" ? (
          <FlatList
            data={personalitiesData}
            keyExtractor={(item) => item.id}
            renderItem={renderPersonalityItem}
            style={styles.bg}
          />
        ) : (
          <View style={styles.hashtagContainer}>
            <View style={styles.hashtagBox}>
              <Feather name="hash" size={40} color="#fff" />
              <TouchableOpacity style={styles.plusIcon}>
                <Feather name="plus" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
            <Text style={styles.hashtagText}>0 Following</Text>
          </View>
        )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: GENERAL },
  headerTopFixed: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: GENERAL,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
    marginTop: 45,
    height: 56,
  },
  iconImg: {
    padding: 6,
    marginRight: 6,
  },
  iconBtn: {
    padding: 6,
    marginLeft: 6,
  },
  header: { fontSize: 24, fontWeight: "bold" },
  tabs: {
    backgroundColor: "#fff",
    flexDirection: "row",
    marginTop: 120,
    padding: 16,
  },
  tabText: { marginRight: 20, fontSize: 16, color: "#888" },
  activeTab: { color: PRIMARY_COLOR, fontWeight: "bold" },

  bg: {
    padding: 16,
    backgroundColor: "#fff",
    flex: 1,
  },
  personalityItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderColor: "#ccc",
  },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: "600" },
  count: { fontSize: 14, color: "#666" },
  followBtn: {
    backgroundColor: PRIMARY_COLOR,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    width: 100,
    alignItems: "center",
  },
  followingBtn: {
    backgroundColor: "#ccc",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    width: 100,
  },
  btnText: { color: "#fff", fontWeight: "bold", textAlign: "center" },

  hashtagContainer: {
    flex: 1,
    backgroundColor: TEAL,
    justifyContent: "center",
    alignItems: "center",
  },
  hashtagBox: {
    width: 80,
    height: 80,
    borderWidth: 2,
    borderColor: "#fff",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  plusIcon: {
    position: "absolute",
    bottom: -6,
    right: -6,
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 12,
    padding: 4,
  },
  hashtagText: {
    marginTop: 12,
    color: "#fff",
    fontSize: 16,
  },
});
