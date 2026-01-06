import React from "react";
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Share,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

const Header = () => {

  const onShare = async () => {
    try {
      await Share.share({
        message: "Check out this app: TrueView",
        url: "https://example.com",
        title: "TrueView",
      });
    } catch (error) {
      console.warn("Share error", error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContent}>
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Image
              source={require("../assets/icons/search.png")}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search..."
              placeholderTextColor="#999"
            />

            <View style={styles.scanIcons}>
              <TouchableOpacity style={styles.iconButton}>
                <Ionicons
                  name="scan-outline"
                  size={20}
                  color="#666"
                  style={styles.icon}
                />
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconButton}>
                <MaterialIcons
                  name="mic-none"
                  size={24}
                  color="#666"
                  style={styles.icon}
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.shareButton} onPress={onShare}>
            <Image
              source={require("../assets/icons/share-1.png")}
              style={styles.shareIcon}
            />
          </TouchableOpacity>
        </View> 
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
 padding:12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 40,
    flex: 1,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#000000",
    paddingVertical: 8,
  },
  scanIcons: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 10,
    color: "#0000",
    paddingVertical: 8,
  },
  iconButton: {
    marginLeft: 8,
    padding: 4,
  },
  icon: {
    width: 20,
    height: 20,
    tintColor: "E0F4F3",
  },
  searchIcon: {
    width: 20,
    height: 20,
    tintColor: "E0F4F3",
    marginRight: 5
  },
  shareButton: {
    marginLeft: 10,
    padding: 8,
    backgroundColor: "#ffff",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  shareIcon: {
    width: 20,
    height: 20,
    tintColor: "E0F4F3",
  },
});

export default Header;
