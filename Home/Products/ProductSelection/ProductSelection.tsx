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
import { convertFromUSD } from "../../../components/CurrencyConverter";
import { NumberFormatter } from "../../../components/NumberFormerter";

const ProductSelection = ({ product }) => {
  const userCurrency = useSelector((data: any) => data.appState.userCurrency);
  const userCurrencySymbol = useSelector(
    (data: any) => data.appState.userCurrencySymbol
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const variations = product.units;
  //console.log(product.units[0].unitMedia[0].url)

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Start Order</Text>
      <Text style={styles.subtitle}>Select color and Size</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {variations?.map((variant: any, index: number) => {
          const isSelected = selectedIndex === index;
          return (
            <TouchableOpacity
              key={index}
              activeOpacity={0.8}
              onPress={() => setSelectedIndex(index)}
              style={[styles.card, isSelected && styles.selectedCard]}
            >
              <Image
                source={{ uri: variant.unitMedia[0]?.url }}
                style={styles.image}
              />
              <Text style={styles.color}>{variant?.metadata?.color}</Text>
              <Text style={styles.price}>
                {userCurrencySymbol}
                {NumberFormatter(
                  convertFromUSD(Number(variant?.price), userCurrency)
                )}
              </Text>
              <Text style={styles.brand}>
                Bloomzon Elite {isSelected ? "✓" : ""}
              </Text>
              <Text style={styles.stockStatus}>In-Stock</Text>
              <Text style={styles.availability}>Available in size of 5-13</Text>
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
  color: {
    fontSize: 16,
    fontWeight: "bold",
  },
  price: {
    fontSize: 14,
    color: "#333",
  },
  brand: {
    fontSize: 12,
    color: "#666",
  },
  stockStatus: {
    fontSize: 12,
    color: "green",
  },
  availability: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
});

export default ProductSelection;
