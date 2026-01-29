import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import React, { useCallback, useRef } from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import { selectCartTotalItems } from "util/selectors/cart";

const Cart = () => {
  const totalItems = useSelector(selectCartTotalItems("mainCart"));

  return (
    <Pressable style={styles.cartWrapper}>
      {totalItems > 0 && (
        <View style={styles.cartBadgeWrapper}>
          <Text style={{ color: "#fff", fontSize: 12, fontWeight: "bold" }}>
            {totalItems}
          </Text>
        </View>
      )}
      <View style={styles.cartInnerHolder}>
        <MaterialIcons name={"shopping-cart"} size={30} color={"#2dc652"} />
      </View>

      <View style={styles.cartLabelWrapper}>
        <Text style={styles.cartLabel}>Free shipping</Text>
      </View>
    </Pressable>
  );
};

export default Cart;

const styles = StyleSheet.create({
  cartWrapper: {
    //backgroundColor: "yellow",
    width: 78,
    height: 70,
    position: "absolute",
    zIndex: 1,
    right: 3,
    top: Platform.OS === "ios" ? -130 : -95,
    alignItems: "center",
    borderRadius: 50,
    alignSelf: "flex-end",
  },
  cartInnerHolder: {
    borderColor: "#13a237ff",
    borderWidth: 2,
    width: 50,
    height: 50,
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    bottom: 10,
  },
  cartLabelWrapper: {
    backgroundColor: "#13a237ff",
    width: 65,
    paddingHorizontal: 1,
    alignItems: "center",
    justifyContent: "center",
    height: 13,
    borderRadius: 10,
    position: "absolute",
    bottom: 0,
  },
  cartLabel: {
    fontSize: 8,
    color: "#fff",
  },
  cartBadgeWrapper: {
    borderWidth: 1,
    borderRadius: 20,
    width: 20,
    height: 20,
    borderColor: "#fff",
    backgroundColor: "red",
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    right: 20,
    top: 5,
    zIndex: 1,
  },
});
