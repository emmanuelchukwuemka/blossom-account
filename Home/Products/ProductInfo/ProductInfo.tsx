import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, Alert } from "react-native";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { NumberFormatter } from "components/NumberFormerter";
import { convertFromUSD } from "components/CurrencyConverter";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import Favorites from "services/retail_favorites/retail_favorites";

const ProductInfo = ({ product }) => {
  const userCurrency = useSelector((state: any) => state.appState.userCurrency);
  const userCurrencySymbol = useSelector(
    (state: any) => state.appState.userCurrencySymbol
  );

  const userId = useSelector((state: any) => state.appState.userID); // adjust if needed
  const isLoggedIn = useSelector((state: any) => state.appState.isLoggedIn);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleFavorite = async () => {
    if (!isLoggedIn) {
      Alert.alert("Login required", "Please login to add favorites");
      return;
    }

    try {
      setLoading(true);

      const response = await Favorites.createFavorites({
        productID: product.id,
        userID: userId,
        actionType: isFavorite ? "remove" : "add",
      });
      if (response.code !== 201) {
        throw new Error("Failed to update favorites");
      }

      setIsFavorite(!isFavorite);
    } catch (error) {
      Alert.alert("Error", "Unable to update favorite");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>{product.name}</Text>

      {/* Orders + Favorite */}
      <View style={styles.ordersRow}>
        <Text style={styles.ordersText}>0 orders | See store reviews</Text>

        <Pressable onPress={toggleFavorite} disabled={loading}>
          <MaterialCommunityIcons
            name={isFavorite ? "cards-heart" : "cards-heart-outline"}
            size={22}
            color={isFavorite ? "black" : "gray"}
          />
        </Pressable>
      </View>

      {/* Price (Single Price Only) */}
      <View style={styles.priceBox}>
        <Text style={styles.price}>
          {userCurrencySymbol}
          {NumberFormatter(
            convertFromUSD(product.base_price, userCurrency)
          )}
        </Text>
      </View>

      {/* Rating */}
      <View style={styles.ratingRow}>
        <FontAwesome name="star" size={18} color="#FFA500" />
        <FontAwesome name="star" size={18} color="#FFA500" />
        <FontAwesome name="star" size={18} color="#FFA500" />
        <FontAwesome name="star" size={18} color="#FFA500" />
        <FontAwesome name="star-o" size={18} color="#FFA500" />
        <Text style={styles.ratingText}>(173)</Text>
      </View>

      <View style={styles.divider} />

      {/* Club Info */}
      <Text style={styles.clubTitle}>Bloomzon Elite Buyer Club</Text>

      <View style={styles.discountRow}>
        <FontAwesome name="diamond" size={18} color="black" />
        <Text style={styles.discountText}>
          5% off on Bloomzon purchases
        </Text>
        <AntDesign name="right" size={16} color="black" />
      </View>
    </View>
  );
};

export default ProductInfo;
const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "white"
  },
  title: {
    fontSize: 20,
    fontWeight: "500",
    marginBottom: 8
  },
  ordersRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16
  },
  ordersText: {
    color: "gray"
  },
  priceBox: {
    marginBottom: 16
  },
  price: {
    fontSize: 22,
    fontWeight: "600"
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16
  },
  ratingText: {
    marginLeft: 6,
    color: "gray"
  },
  divider: {
    height: 1,
    backgroundColor: "#e5e5e5",
    marginBottom: 16
  },
  clubTitle: {
    fontSize: 17,
    fontWeight: "500",
    marginBottom: 8
  },
  discountRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  discountText: {
    fontSize: 14
  }
});
