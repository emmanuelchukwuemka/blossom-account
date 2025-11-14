import React from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

const products = [
  {
    id: "1",
    image: require("../assets/icons/iphone-small.png"),
    price: "₦12,000",
    moq: "2 pieces (MOQ)",
  },
  {
    id: "2",
    image: require("../assets/icons/s23-ultra.png"),
    price: "₦11,000",
    moq: "2 pieces (MOQ)",
  },
  {
    id: "3",
    image: require("../assets/icons/iphone-small.png"),
    price: "₦12,000",
    moq: "2 pieces (MOQ)",
  },
  {
    id: "4",
    image: require("../assets/icons/iphone-small.png"),
    price: "₦12,000",
    moq: "2 pieces (MOQ)",
  },
  {
    id: "5",
    image: require("../assets/icons/s23-ultra.png"),
    price: "₦11,000",
    moq: "2 pieces (MOQ)",
  },
  {
    id: "6",
    image: require("../assets/icons/iphone-small.png"),
    price: "₦12,000",
    moq: "2 pieces (MOQ)",
  },
  {
    id: "7",
    image: require("../assets/icons/iphone-small.png"),
    price: "₦12,000",
    moq: "2 pieces (MOQ)",
  },
  {
    id: "8",
    image: require("../assets/icons/iphone-small.png"),
    price: "₦12,000",
    moq: "2 pieces (MOQ)",
  },
  {
    id: "9",
    image: require("../assets/icons/s23-ultra.png"),
    price: "₦11,000",
    moq: "2 pieces (MOQ)",
  },
];

const AddedtoCart = ({ visible, onClose }:any) => {

  const renderItem = ({ item }:any) => (
    <TouchableOpacity style={styles.card}>
      <Image source={item.image} style={styles.productImage} />
      <Text style={styles.price}>{item.price}</Text>
      <Text style={styles.moq}>{item.moq}</Text>
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerText}>Added to Cart!</Text>
            <TouchableOpacity onPress={onClose} >
              <Ionicons name="close" size={22} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Related Products */}
          <Text style={styles.subHeader}>
            Related products from this supplier
          </Text>
          <FlatList
            data={products}
            keyExtractor={(item) => item.id}
            numColumns={3}
            renderItem={renderItem}
            columnWrapperStyle={{ justifyContent: "space-between" }}
            contentContainerStyle={{ paddingBottom: 10 }}
            showsVerticalScrollIndicator={false}
          />

          {/* Bottom Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              onPress={() => {
               Alert.alert("Order screen in development..");

                onClose()
              }}
              style={styles.continueBtn}
            >
              <Text style={styles.continueText}>Continue</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cartBtn}
            >
              <Text style={styles.cartText}>View Cart</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    padding: 15,
    maxHeight: "80%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  headerText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#F57C00",
  },
  subHeader: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
    color: "#222",
  },
  card: {
    backgroundColor: "#f8f8f8",
    borderRadius: 8,
    width: (width - 60) / 3,
    padding: 8,
    marginBottom: 12,
    alignItems: "center",
  },
  productImage: {
    width: 70,
    height: 70,
    resizeMode: "contain",
    marginBottom: 6,
  },
  price: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#000",
  },
  moq: {
    fontSize: 11,
    color: "#555",
    textAlign: "center",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 20,
  },
  continueBtn: {
    borderWidth: 1,
    borderColor: "#F57C00",
    borderRadius: 6,
    paddingVertical: 12,
    paddingHorizontal: 25,
    flex: 1,
    marginRight: 8,
    alignItems: "center",
  },
  continueText: {
    color: "#F57C00",
    fontWeight: "600",
  },
  cartBtn: {
    backgroundColor: "#F57C00",
    borderRadius: 6,
    paddingVertical: 12,
    paddingHorizontal: 25,
    flex: 1,
    marginLeft: 8,
    alignItems: "center",
  },
  cartText: {
    color: "#fff",
    fontWeight: "600",
  },
});

export default AddedtoCart;
