import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { formatMoney } from "util/helper/Helper";

const ProductBasicInfo = React.memo(
  ({
    productName,
    price,
    symbol,
  }: {
    productName: string;
    price: number;
    symbol: string;
  }) => {
    return (
      <View style={{ padding: 10 }}>
        <Text style={{ fontSize: 16 }} numberOfLines={1}>
          {productName}
        </Text>
        <Text style={styles.price}>{formatMoney(symbol, price)}</Text>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "grey",
  },
  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    //maxHeight: "20%",
    position: "absolute",
    zIndex: 1,
    bottom: 0,
    width: "100%",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
    backgroundColor: "#fff",
  },
  backButton: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#222",
  },
  content: {
    //paddingHorizontal: 10,
    paddingBottom: "15%",
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#222",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    lineHeight: 22,
  },
  modalView: {
    margin: 10,
    backgroundColor: "white",
    borderRadius: 1,
    width: "100%",
    height: "100%",
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  productImagesWrapper: {
    backgroundColor: "#e9ecef",
    borderRadius: 3,
    width: 120,
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  unitTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginVertical: 10,
  },
  unitDescription: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
  },

  // ////////
  optionSection: {
    marginBottom: 20,
  },
  price: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
    color: "#33333379",
  },
  selectedValue: {
    color: "#000",
    fontWeight: "500",
  },
  optionValues: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  optionButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 0.5,
    borderColor: "#ddd",
    borderRadius: 3,
    backgroundColor: "#f8f8f8",
    minWidth: 70,
    alignItems: "center",
  },
  optionButtonSelected: {
    borderColor: "#f48c06",
    backgroundColor: "#f48c0619",
  },
  optionButtonDisabled: {
    opacity: 0.4,
  },
  optionText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  optionTextSelected: {
    color: "#000",
    fontWeight: "600",
  },
  optionTextDisabled: {
    color: "#999",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 15,
    paddingHorizontal: 4,
  },
  actionButton: {
    flex: 1,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },

  pickItText: {
    color: "#333",
    fontWeight: "500",
  },

  rushHour: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  addToFavButton: {
    width: 48,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderRadius: 28,
    borderColor: "#33333349",
  },

  // Buy Now button
  buyNowButton: {
    backgroundColor: "#fff",
    borderColor: "#f48c06",
    borderWidth: 1,
  },
  buyNowText: {
    color: "#f48c06",
    fontWeight: "500",
  },

  // Add to Main Cart button
  addToMainCartButton: {
    backgroundColor: "#f48c06",
    borderWidth: 1,
    borderColor: "#fff",
  },
  addToMainCartText: {
    color: "#fff",
    fontWeight: "500",
  },
});

export default ProductBasicInfo;
