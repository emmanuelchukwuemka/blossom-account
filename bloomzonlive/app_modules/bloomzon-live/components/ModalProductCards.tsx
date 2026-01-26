import { SwapSearchProductsToRetailType } from "bloomzonlive/app_modules/blozomSearch/funcs/SwapSearchProductsToRetailType";
import { Colors } from "bloomzonlive/constants/Colors";
import { width } from "bloomzonlive/glob/style";
import useUser from "bloomzonlive/hooks/useUser";
import { router } from "expo-router";
import { useCartActions } from "global-hooks/useCartsProductsActions";
import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Pressable,
} from "react-native";
const CARD_WIDTH = (width - 48) / 2; // 16px padding on both sides + 16px gap

const ModalProductCard = ({ item }) => {
    const {user}=useUser();
  const { addProduct, removeProduct, productIdsInCart,cart } = useCartActions(Number(user?.id||0));
  const [loadingAdd, setLoadingAdd] = useState(false);
  const [loadingRemove, setLoadingRemove] = useState(false);
  const handleAddToCart = async () => {
    try {
      setLoadingAdd(true);
      await addProduct(item);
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
      await removeProduct(item.id);
    } catch (error) {
      console.error("Remove from cart error:", error);
      Alert.alert("Error", "Failed to remove product from cart.");
    } finally {
      setLoadingRemove(false);
    }
  };

  const inCart = productIdsInCart.includes(item.id);

  return (
    <View style={styles.card}>
      {/* Product Image */}
      <Pressable onPress={()=>{
           router.push({
          pathname: "/(screens)/Product/ProductDetails/ProductDetails",
          params: {
            data: JSON.stringify(SwapSearchProductsToRetailType(item)),
          },
        });
      }}>

      {item.images ? (
        <Image
          source={{ uri: (item.images as any)?.split(",")[0] }}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.image, styles.noImage]}>
          <Text style={{ color: "#888" }}>No Image</Text>
        </View>
      )}

      {/* Title and Price */}
      <Text style={styles.title} numberOfLines={1}>
        {item.title ?? "Untitled"}
      </Text>
      <Text style={styles.price}>${item.price}</Text>
      </Pressable>

      {/* Action Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[styles.button, inCart && { backgroundColor: "#ccc" }]}
          onPress={handleAddToCart}
          disabled={loadingAdd || inCart}
        >
          {loadingAdd ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.buttonText}>
              {inCart ? "In Cart" : "Add to Cart"}
            </Text>
          )}
        </TouchableOpacity>

        {inCart && (
          <TouchableOpacity
            style={[styles.button, styles.removeButton]}
            onPress={handleRemoveFromCart}
            disabled={loadingRemove}
          >
            {loadingRemove ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Remove</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default ModalProductCard;

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: "#fafafa",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 16,
  },
  image: {
    width: "100%",
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: "#f0f0f0",
  },
  noImage: {
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 4,
  },
  price: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.primary,
    marginBottom: 10,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  button: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  removeButton: {
    backgroundColor: "#FF4D4F",
    marginLeft: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
});
