import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { ScrollView } from "react-native-virtualized-view";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import YourAccountHeader from "../../components/YourAccountHeader";
import { useSelector } from "react-redux";

const { width, height } = Dimensions.get("window");

// Reusable Menu Component
const MenuItem = ({ label, onPress }) => (
  <TouchableOpacity onPress={onPress}>
    <View style={styles.menuItem}>
      <Text style={styles.menuText}>{label}</Text>
      <Ionicons name="chevron-forward-outline" size={20} color="black" />
    </View>
  </TouchableOpacity>
);

const YourAccount = () => {
  const isLoggedIn = useSelector((state: any) => state.appState.isLoggedIn);
  const navigation = useRouter();

  return (
    <View style={styles.container}>
      <YourAccountHeader />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Section Title */}
        <Text style={styles.headText}>Account Settings</Text>

        {/* Menu List */}
        <MenuItem
          label="Login & Security"
          onPress={() => navigation.navigate("/login")}
        />

        <MenuItem
          label="Login With Bloomzon"
          onPress={() => navigation.navigate("/coming-soon")}
        />

        <MenuItem
          label="Register A Business Account"
          onPress={() => navigation.navigate("/signup")}
        />

        <MenuItem
          label="Change Currency"
          onPress={() => navigation.navigate("/(view)/currency")}
        />

        <MenuItem
          label="Delete Your Account"
          onPress={() => navigation.navigate("/coming-soon")}
        />

        <MenuItem
          label="My Coupon"
          onPress={() => navigation.navigate("/coming-soon")}
        />

        <MenuItem
          label="My Address"
          onPress={() =>
            navigation.navigate("/(screens)/(Address)/YourAddresses")
          }
        />

        <MenuItem
          label="Manage Your Profile"
          onPress={() => navigation.navigate("/coming-soon")}
        />

        <MenuItem
          label="Manage Your Accounts/IDs"
          onPress={() => navigation.navigate("/coming-soon")}
        />

        {/* Extra bottom spacing */}
        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },

  headText: {
    fontSize: width * 0.055,
    fontWeight: "600",
    marginTop: height * 0.02,
    marginBottom: height * 0.015,
    marginLeft: width * 0.05,
  },

  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: width * 0.92,
    alignSelf: "center",
    height: height * 0.068,
    backgroundColor: "white",
    borderRadius: 10,
    paddingHorizontal: width * 0.04,
    marginBottom: height * 0.01,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  menuText: {
    fontSize: width * 0.0425,
    fontWeight: "400",
    color: "black",
  },
});

export default YourAccount;
