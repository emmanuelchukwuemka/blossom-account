import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { NumberFormatter } from "components/NumberFormerter";
import { convertFromUSD } from "components/CurrencyConverter";
import { useSelector } from "react-redux";

const ProductInfo = ({ product }) => {
  let userCurrency = useSelector((data: any) => data.appState.userCurrency);
  let userCurrencySymbol = useSelector(
    (data: any) => data.appState.userCurrencySymbol
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{product.name}</Text>

      <View style={styles.ordersRow}>
        <Text style={styles.ordersText}>0 orders | See store reviews</Text>
        <AntDesign name="hearto" size={20} color="black" />
      </View>

      <View style={styles.priceRow}>
        <View style={styles.priceColumn}>
          <Text style={styles.price}>
            {userCurrencySymbol}
            {NumberFormatter(convertFromUSD(product.base_price, userCurrency))}
          </Text>
          <Text style={styles.quantity}>Min. order: 100 pieces</Text>
        </View>
        <View style={styles.priceColumn}>
          <Text style={styles.price}>
            {userCurrencySymbol}
            {NumberFormatter(
              convertFromUSD(
                product.base_price - (product.base_price * 5) / 100,
                userCurrency
              )
            )}
          </Text>
          <Text style={styles.quantity}>300-400 pieces</Text>
        </View>
        <View style={styles.priceColumn}>
          <Text style={styles.price}>
            {userCurrencySymbol}
            {NumberFormatter(
              convertFromUSD(
                product.base_price - (product.base_price * 10) / 100,
                userCurrency
              )
            )}
          </Text>
          <Text style={styles.quantity}>500-999 pieces</Text>
        </View>
      </View>

      <View style={styles.ratingRow}>
        <FontAwesome name="star" size={20} color="#FFA500" />
        <FontAwesome name="star" size={20} color="#FFA500" />
        <FontAwesome name="star" size={20} color="#FFA500" />
        <FontAwesome name="star" size={20} color="#FFA500" />
        <FontAwesome name="star-o" size={20} color="#FFA500" />
        <Text style={styles.ratingText}>(173)</Text>
      </View>

      <View style={styles.divider} />

      <Text style={styles.clubTitle}>Bloomzon Elite Buyer club</Text>

      <View style={styles.discountRow}>
        <FontAwesome
          name="diamond"
          size={20}
          color="black"
          style={styles.diamondIcon}
        />
        <Text style={styles.discountText}>5 percent off on your purchase</Text>
        <Text style={styles.discountText}>on Bloomzon</Text>
        <AntDesign name="right" size={20} color="black" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "white",
  },
  title: {
    fontSize: 20,
    fontWeight: "500",
    marginBottom: 8,
  },
  ordersRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  ordersText: {
    color: "gray",
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  priceColumn: {
    alignItems: "center",
  },
  price: {
    fontSize: 13,
    fontWeight: "500",
  },
  quantity: {
    color: "gray",
    fontSize: 12,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  ratingText: {
    marginLeft: 8,
    color: "gray",
  },
  divider: {
    height: 1,
    backgroundColor: "lightgray",
    marginBottom: 16,
  },
  clubTitle: {
    fontSize: 18,
    fontWeight: "500",
    marginBottom: 8,
  },
  discountRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  diamondIcon: {
    marginRight: 8,
  },
  discountText: {
    fontSize: 14,
    marginRight: 4,
  },
});

export default ProductInfo;
