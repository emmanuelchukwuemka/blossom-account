import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useRouter, Link } from "expo-router";

const { width, height, fontScale } = Dimensions.get("window");

const OnboardB = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Skip button */}
      <TouchableOpacity
        onPress={() => router.replace("/home")}
        style={styles.skipWrapper}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Onboarding image */}
      <Image
        style={styles.OnboardImage}
        source={require("../assets/onboardb.png")}
      />

      {/* Heading */}
      <Text style={styles.logoText}>Choose item</Text>

      {/* Sub description */}
      <Text style={styles.descriptionText1}>
        Make a smart choice with us, choose from
      </Text>
      <Text style={styles.descriptionText2}>
        our wide range of products.
      </Text>

      {/* Bottom Section */}
      <View style={styles.bottomContainer}>
        {/* Page indicators */}
        <View style={styles.indicatorsContainer}>
          <View style={styles.indicatorActive} />
          <View style={styles.indicatorActive} />
          <View style={styles.indicatorInactive} />
        </View>

        {/* Next button */}
        <Link href="/screen3" asChild>
          <TouchableOpacity>
            <Image
              style={styles.nextButton}
              source={require("../assets/loadb.png")}
            />
          </TouchableOpacity>
        </Link>
      </View>

      <StatusBar style="auto" />
    </View>
  );
};

export default OnboardB;

//
// ─── STYLES ─────────────────────────────────────────────────────────────
//

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  skipWrapper: {
    width: "100%",
    alignItems: "flex-end",
    marginTop: 45,
  },

  skipText: {
    fontSize: fontScale * 18,
    color: "black",
  },

  OnboardImage: {
    width: width * 0.9,
    height: height * 0.4,
    resizeMode: "contain",
    marginTop: 20,
  },

  logoText: {
    fontSize: height * 0.035,
    color: "black",
    marginTop: 20,
    fontWeight: "600",
    textAlign: "center",
  },

  descriptionText1: {
    color: "rgba(0,0,0,0.5)",
    fontSize: 16,
    marginTop: 10,
    textAlign: "center",
  },

  descriptionText2: {
    color: "rgba(0,0,0,0.5)",
    fontSize: 16,
    marginTop: 2,
    textAlign: "center",
  },

  bottomContainer: {
    width: "100%",
    paddingHorizontal: 20,
    position: "absolute",
    bottom: 50,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  indicatorsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  indicatorActive: {
    width: 22,
    height: 6,
    backgroundColor: "orange",
    borderRadius: 5,
    marginRight: 8,
  },

  indicatorInactive: {
    width: 15,
    height: 6,
    backgroundColor: "gray",
    borderRadius: 5,
    marginRight: 8,
  },

  nextButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    resizeMode: "contain",
  },
});
