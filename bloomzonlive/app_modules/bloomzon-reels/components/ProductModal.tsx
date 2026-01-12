import React, { useState } from "react";
import {
  Modal,
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Product } from "../../types/product.interface";
import { Ionicons } from "@expo/vector-icons";
import { AntDesign } from "@expo/vector-icons";
import { formatToDollars } from "../../../logics/format";
import { useCartActions } from "global-hooks/useCartsProductsActions";
import useUser from "bloomzonlive/hooks/useUser";

interface Props {
  visible: boolean;
  onClose: () => void;
  product: Product;
}


export const ProductModal: React.FC<Props> = ({ visible, onClose, product }) => {
  const { user } = useUser();
  const { addProduct, removeProduct, productIdsInCart } = useCartActions(
    Number(user?.id || 0)
  );

  const [loadingAdd, setLoadingAdd] = useState(false);
  const [loadingRemove, setLoadingRemove] = useState(false);

  if (!product) return null;

  const inCart = productIdsInCart.includes(product.id);

  const handleAddToCart = async () => {
    try {
      setLoadingAdd(true);
      await addProduct(product);
    } catch (error) {
      console.error("Add to cart error:", error);
      Alert.alert("Error", "Failed to add product to cart.");
    } finally {
      setLoadingAdd(false);
    }
  };

  const handleRemoveFromCart = async () => {
    try {
      setLoadingRemove(true);
      await removeProduct(product.id);
    } catch (error) {
      console.error("Remove from cart error:", error);
      Alert.alert("Error", "Failed to remove product from cart.");
    } finally {
      setLoadingRemove(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1, justifyContent: "flex-end" }}
          keyboardVerticalOffset={0}
        >
          <View style={styles.container}>
            {/* Close Button */}
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <Ionicons name="close" size={22} color="#333" />
            </TouchableOpacity>

            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
              {/* Product Image */}
              <Image
                source={{
                  uri:
                    typeof product.images === "string"
                      ? (product.images as string).split(",")[0]
                      : product.images?.[0],
                }}
                style={styles.productImage}
                resizeMode="contain"
              />

              {/* Title */}
              <Text style={styles.title} numberOfLines={2}>
                {product.title}
              </Text>

              {/* Price Row */}
              <View style={styles.priceRow}>
                <Text style={styles.price}>
                  {formatToDollars(product?.price || 0)}
                </Text>
                {product.slashPrice && (
                  <Text style={styles.slashPrice}>
                    {formatToDollars(product.slashPrice)}
                  </Text>
                )}
                {product.percentageOff && (
                  <Text style={styles.discount}>{product.percentageOff}% OFF</Text>
                )}
              </View>

              {/* Rating */}
              <View style={styles.ratingRow}>
                <AntDesign name="star" size={16} color="#f7b500" />
                <Text style={styles.ratingText}>
                  {product.rating || 0} ({product.soldCounter || 0})
                </Text>
              </View>

              {/* Bonus / Info Text */}
              <Text style={styles.bonusText}>
                Get a{" "}
                <Text style={{ fontWeight: "bold", color: "#00a650" }}>
                  $8 bonus
                </Text>{" "}
                when you reload{" "}
                <Text style={{ fontWeight: "bold" }}>$100</Text> or more to your
                gift card balance (Restrictions apply).
              </Text>
            </ScrollView>

            {/* Bottom Buttons */}
            <View style={styles.bottomRow}>
              {/* Add to Cart */}
              <TouchableOpacity
                style={[styles.cartBtn, inCart && styles.inCartBtn]}
                onPress={inCart ? handleRemoveFromCart : handleAddToCart}
                disabled={loadingAdd || loadingRemove}
              >
                {loadingAdd || loadingRemove ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.cartBtnText}>
                    {inCart ? "Remove from Cart" : "Add to Cart"}
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({



  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  container: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    height: "50%",
    padding: 16,
  },
  closeBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 10,
    backgroundColor: "#f5f5f5",
    borderRadius: 20,
    padding: 4,
  },
  productImage: {
    width: "100%",
    backgroundColor:"#ffffff6d",
    height: 220,
    marginTop: 20,
    borderRadius:5
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 12,
    color: "#111",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    gap: 6,
  },
  price: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
  },
  slashPrice: {
    fontSize: 14,
    color: "#888",
    textDecorationLine: "line-through",
  },
  discount: {
    fontSize: 14,
    color: "#ff6a00",
    fontWeight: "600",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    color: "#333",
  },
  bonusText: {
    fontSize: 13,
    color: "#333",
    marginTop: 12,
    lineHeight: 18,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  cartBtn: {
    flex: 1,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ff6a00",
    borderRadius: 6,
    paddingVertical: 12,
    marginRight: 10,
  },
  cartBtnText: {
    textAlign: "center",
    color: "#ff6a00",
    fontWeight: "600",
  },
  buyBtn: {
    flex: 1,
    backgroundColor: "#ff6a00",
    borderRadius: 6,
    paddingVertical: 12,
  },
  buyBtnText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "600",
  },
   inCartBtn: {
    backgroundColor: "#ff4d4f",
  },

});

export default ProductModal;
