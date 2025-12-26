import React from "react";
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Platform,
  Dimensions,
  Text
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const windowHeight = Dimensions.get("window").height;

interface HeaderProps {
  title?: string;
}

const Header: React.FC<HeaderProps> = ({ title = "" }) => {
  const router = useRouter();

  const handleGoBack = () => {
    router.push("/account"); // fallback route
  };

  return (
    <View style={styles.container}>
      {/* Left: Back button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={handleGoBack}
        hitSlop={10}
      >
        <MaterialCommunityIcons
          name="keyboard-backspace"
          size={32}
          color="black"
        />
      </TouchableOpacity>

      {/* Center: Title */}
      <View style={styles.titleWrapper}>
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
      </View>

      {/* Right spacer to balance layout */}
      <View style={styles.rightSpacer} />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "powderblue",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    height: Platform.OS === "ios" ? 100 : 80
  },

  backButton: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "ios" ? 30 : 20
  },

  titleWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
       paddingHorizontal: 16,
    paddingTop: Platform.OS === "ios" ? 30 : 20
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "black"
  },

  rightSpacer: {
    width: 43 // same width as back button area
  }
});

