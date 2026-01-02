import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  Platform,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSelector, useDispatch } from "react-redux";
import {
  setExchangeRates,
  setUserSelectCurrency,
  setAddToCartModalVisible,
  setMoreLikeModalVisible,
  setAddToCartSuccessfullyModalVisible,
  setSelectQtyModalVisible,
  setUserCurrencyCountry,
  setCityModal,
  setCountryID,
  setCurrency,
  setCurrencyName,
  setCurrencySymbol,
  setStateModal,
  setCountryModal,
} from "../Redux/Stores/appSettings";
import { startAppX } from "../Redux/Stores/productStore";
import { useRouter } from "expo-router";
import { Loading } from "components/ActivityIndicator/Loading";
import ExchangeRateService from "services/exchangeRates/exchageRates";

const { width, height, fontScale } = Dimensions.get("window");

const OnboardA = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const isLoggedIn = useSelector(
    (data: { appState: { isLoggedIn: boolean } }) => data.appState.isLoggedIn
  );

  const [loading, setLoading] = React.useState(true);

  // Reset states
  dispatch(setUserSelectCurrency(false));
  dispatch(setCityModal(false));
  dispatch(setCountryModal(false));
  dispatch(setStateModal(false));
  //dispatch(setCurrencyName(""));
  //dispatch(setCurrencySymbol(""));
  //dispatch(setCurrency(""));

  const fetchExchangeRates = async () => {
    try {
      setLoading(true);
      const data = await ExchangeRateService.getExchangeRates();
      dispatch(setExchangeRates(data));
    } catch (error) {
      console.error("Error fetching exchange rate:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExchangeRates();

    if (isLoggedIn) {
      dispatch(startAppX(true));
      dispatch(setAddToCartModalVisible(false));
      dispatch(setAddToCartSuccessfullyModalVisible(false));
      dispatch(setMoreLikeModalVisible(false));
      dispatch(setSelectQtyModalVisible(false));
      dispatch(setUserCurrencyCountry(""));
      router.replace("/home");
    }
  }, []);

  return (
    <View style={styles.container}>
      {/* Skip button */}
      <TouchableOpacity
        onPress={() => router.replace("/home")}
        style={styles.skipWrapper}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Image */}
      <Image
        style={styles.OnboardImage}
        source={require("../assets/onboardinga.png")}
      />

      {/* Title */}
      <Text style={styles.logoText}>E-Commerce App</Text>

      {/* Description */}
      <Text style={styles.descriptionText1}>
        Bloomzon is an e-commerce solution, a one stop shop
      </Text>
      <Text style={styles.descriptionText2}>
        for sales of global brand products and service delivery.
      </Text>

      {/* Bottom section (Indicators + Next button) */}
      <View style={styles.bottomContainer}>
        <View style={styles.indicatorsContainer}>
          <View style={styles.indicatorActive} />
          <View style={styles.indicatorInactive} />
          <View style={styles.indicatorInactive} />
        </View>

        <TouchableOpacity onPress={() => router.navigate("/screen2")}>
      
            <Image
              style={styles.nextButton}
              source={require("../assets/loada.png")}
            />
       
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </View>
  );
};

export default OnboardA;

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
    marginTop: 20,
    color: "black",
    fontWeight: "600",
    textAlign: "center",
  },

  descriptionText1: {
    fontSize: 16,
    color: "rgba(0,0,0,0.5)",
    marginTop: 10,
    textAlign: "center",
  },

  descriptionText2: {
    fontSize: 16,
    color: "rgba(0,0,0,0.5)",
    textAlign: "center",
    marginTop: 2,
  },

  bottomContainer: {
    width: "100%",
    paddingHorizontal: 20,
    position: "absolute",
    bottom: 50, // Adjust page indicator & next button near bottom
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
