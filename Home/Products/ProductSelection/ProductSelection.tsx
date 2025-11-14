import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useSelector } from "react-redux";
import {
  convertFromProductCurrency,
  convertFromUSD,
} from "../../../components/CurrencyConverter";
import { NumberFormatter } from "../../../components/NumberFormerter";

const ProductSelection = ({ product }) => {
  const userCurrency = useSelector((data: any) => data.appState.userCurrency);
  const userCurrencySymbol = useSelector(
    (data: any) => data.appState.userCurrencySymbol
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const variants = product?.variants || [];

  //console.log("product=>", JSON.stringify(product, null, 2));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Start Order</Text>
      <Text style={styles.subtitle}>Select Variant</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {variants.map((variant: any, index: number) => {
          const isSelected = selectedIndex === index;
          const variantPrice =
            Number(product?.base_price || 0) +
            Number(variant?.price_offset || 0);
          const isInStock = (variant?.stock || 0) > 0;

          return (
            <TouchableOpacity
              key={variant.id}
              activeOpacity={0.8}
              onPress={() => setSelectedIndex(index)}
              style={[styles.card, isSelected && styles.selectedCard]}
            >
              <Image
                source={{
                  uri:
                    variant?.option_media?.url ||
                    product?.productMedia?.[0]?.url ||
                    "https://via.placeholder.com/150",
                }}
                style={styles.image}
              />

              <View style={styles.optionsContainer}>
                {Object.entries(variant?.options || {}).map(
                  ([key, value]: [string, string]) => (
                    <Text key={key} style={styles.optionText}>
                      {key}: {value}
                    </Text>
                  )
                )}
              </View>

              <Text style={styles.price}>
                {userCurrencySymbol}
                {NumberFormatter(
                  convertFromProductCurrency(
                    variantPrice,
                    product?.currency?.code || "USD",
                    userCurrency
                  )
                )}
              </Text>

              <Text style={styles.brand}>
                Bloomzon Elite {isSelected ? "✓" : ""}
              </Text>

              <Text
                style={[
                  styles.stockStatus,
                  { color: isInStock ? "green" : "red" },
                ]}
              >
                {isInStock ? "In Stock" : "Out of Stock"}
              </Text>

              <Text style={styles.availability}>
                {variant.stock || 0} units available
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 16,
  },
  scrollContainer: {
    flexDirection: "row",
  },
  card: {
    width: 150,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 8,
    marginRight: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedCard: {
    borderColor: "orange",
    backgroundColor: "#fff7ef",
  },
  image: {
    width: 130,
    height: 180,
    resizeMode: "contain",
    marginBottom: 8,
  },
  optionsContainer: {
    marginBottom: 8,
    alignItems: "center",
  },
  optionText: {
    fontSize: 12,
    color: "#666",
    textTransform: "capitalize",
  },
  price: {
    fontSize: 14,
    color: "#333",
    fontWeight: "bold",
  },
  brand: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  stockStatus: {
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 4,
  },
  availability: {
    fontSize: 10,
    color: "#666",
    textAlign: "center",
    marginTop: 2,
  },
});

export default ProductSelection;
