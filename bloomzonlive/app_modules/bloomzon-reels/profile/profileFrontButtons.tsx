import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import React from "react";
import { Feather } from "@expo/vector-icons"; 
import { FontAwesome } from "@expo/vector-icons";
import { Alert } from "react-native";

interface Props {
  onFollow: () => void;
  onExternal: () => void;
  onSocialPress: (platform: string) => void;
  following?: boolean;
  loadingFollow:boolean
}

const ProfileActions: React.FC<Props> = ({
  onFollow,
  onExternal,
  onSocialPress,
  following = false,
  loadingFollow=false
}) => {
  return (
    <View style={styles.container}>
      {/* Left side */}
      <View style={styles.leftGroup}>
        <TouchableOpacity
          style={[styles.followButton, following && styles.following]}
          onPress={onFollow}
          disabled={loadingFollow}
        >
          {loadingFollow ? <ActivityIndicator size={18}/>:<Text style={[styles.followText, following && styles.followingText]}>
            {following ? "Following" : "Follow"}
          </Text>}
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconBox} onPress={onExternal}>
          <Feather name="external-link" size={18} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Right side */}
      <View style={styles.rightGroup}>
        <TouchableOpacity
          style={styles.socialBox}
          onPress={() =>{
                 Alert.alert("Not connected","This seller has not yet connect his Youtube account ")

            onSocialPress("youtube")
          }}
        >
          <FontAwesome name="youtube-play" size={20} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.socialBox}
          onPress={() => {
            onSocialPress("instagram")
            Alert.alert("Not connected","This seller has not yet connect his Instagram account ")

          }
        }
        >
          <FontAwesome name="instagram" size={20} color="#fff" />
        </TouchableOpacity>

    
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingVertical: 10,
    padding:10
  },
  leftGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  followButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: "#fff",
  },
  following: {
    backgroundColor: "#f5f5f5",
  },
  followText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  followingText: {
    color: "#666",
  },
  iconBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 6,
    backgroundColor: "#fff",
  },
  rightGroup: {
    flexDirection: "row",
    gap: 10,
  },
  socialBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#555",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default ProfileActions;
