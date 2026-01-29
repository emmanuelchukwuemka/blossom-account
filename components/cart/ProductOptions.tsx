// components/ProductOptions.tsx
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useProductVariants } from "../../util/hooks/useProductVariants";
import { CartQuantity } from "./buttons/CartQuantity";
import { useDispatch, useSelector } from "react-redux";
import { selectCartItemByVariant } from "util/selectors/cart";
import { CartItem } from "types/cart/cart.types";
import {
  addToCart,
  clearCart,
  moveToCart,
  removeFromCart,
  updateCartItem,
} from "Redux/slices/cart";

import { addToMainCartWithSync } from "Redux/thunks/cart.thunks";
import { useRouter } from "expo-router";
import { setAddToCartModalVisible } from "Redux/Stores/appSettings";
import { selectUserId } from "util/selectors/user";
import { Ionicons } from "@expo/vector-icons";
import { AppDispatch } from "bloomzonlive/redux/store";

export const ProductOptions = ({ product }) => {
  if (!product || !product.options || !product.variants) {
    return null;
  }
  const router = useRouter();
  const userId = useSelector(selectUserId);

  const {
    selectedOptions,
    selectedVariant,
    displayPrice,
    isOptionAvailable,
    selectOption,
    clearAllSelections,
  } = useProductVariants(product);

  const dispatch = useDispatch<AppDispatch>();
  // const instantCart = useSelector(
  //   (state: RootState) => state.cartV2.instantCart
  // );
  const cartLoading = false; // useSelector( (state: RootState) => state.cartV2.cartLoading.add);
  // Get current cart item and quantity
  const currentCartItem = useSelector(
    selectCartItemByVariant(
      "instantCart",
      product.id,
      selectedVariant?.id || 0,
    ),
  );
  const cartQuantity = currentCartItem?.quantity || 0;

  // Check if we have a complete variant selection
  const hasCompleteSelection = selectedVariant !== null;

  // Manual add to cart function
  const handleAddToCart = () => {
    if (selectedVariant && selectedVariant.stock > 0) {
      const newCartItem: CartItem = {
        id: Date.now(),
        product: {
          id: product.id,
          name: product.name,
          base_price: product.base_price,
          image: product.image,
        },
        variant: {
          id: selectedVariant.id,
          sku: selectedVariant.sku,
          options: selectedVariant.options,
          price_offset: selectedVariant.price_offset,
        },
        quantity: 1,
        price:
          parseFloat(selectedVariant.price_offset) +
          parseFloat(product.base_price),
        store: product.store,
        subdomain: product.subdomain,
      };

      dispatch(addToCart({ cartType: "instantCart", item: newCartItem }));
    }
  };

  const handleIncrement = () => {
    if (currentCartItem && cartQuantity < (selectedVariant?.stock || 0)) {
      dispatch(
        updateCartItem({
          cartType: "instantCart",
          cartItemId: currentCartItem.id,
          quantity: cartQuantity + 1,
        }),
      );
    }
  };

  const handleDecrement = () => {
    if (currentCartItem && cartQuantity > 1) {
      dispatch(
        updateCartItem({
          cartType: "instantCart",
          cartItemId: currentCartItem.id,
          quantity: cartQuantity - 1,
        }),
      );
    } else if (currentCartItem && cartQuantity === 1) {
      dispatch(
        removeFromCart({
          cartType: "instantCart",
          cartItemId: currentCartItem.id,
        }),
      );
    }
  };

  //   Buy Now handler
  const handleBuyNow = () => {
    if (currentCartItem) {
      dispatch(setAddToCartModalVisible(false));
      dispatch(clearCart("checkoutCart"));
      dispatch(
        moveToCart({
          fromCart: "instantCart",
          toCart: "checkoutCart",
          items: "all",
        }),
      );

      router.push("/Checkout");
      return;
    }

    Alert.alert("", "Please pick an item/variant to purchase");
  };

  const handleAddToMainCart = async () => {
    if (!cartLoading && currentCartItem && userId) {
      try {
        await dispatch(
          addToMainCartWithSync({ userId: userId, item: currentCartItem }),
        ).unwrap();

        // Success
        Alert.alert("Success", "Item added to cart!");

        dispatch(
          removeFromCart({
            cartType: "instantCart",
            cartItemId: currentCartItem.id,
          }),
        );
        dispatch(setAddToCartModalVisible(false));
      } catch (error) {
        // Failure
        Alert.alert("Error", "Failed to add item to cart");
        console.error("Failed to add to main cart:", error);
      }
    }
  };

  return (
    <View>
      <ScrollView style={styles.container}>
        {/* Display Price */}
        <Text style={styles.price}>
          {product.currency?.symbol || "$"}
          {displayPrice.toFixed(2)}
        </Text>

        {/* Stock Status */}
        {selectedVariant && (
          <Text
            style={[
              styles.stock,
              selectedVariant.stock > 0 ? styles.inStock : styles.outOfStock,
            ]}
          >
            {selectedVariant.stock > 0
              ? `${selectedVariant.stock} in stock`
              : "Out of stock"}
          </Text>
        )}

        {/* Selection Summary */}
        {/* {Object.keys(selectedOptions).length > 0 && (
          <View style={styles.selectionSummary}>
            <Text style={styles.summaryText}>
              Selected:{" "}
              {Object.entries(selectedOptions)
                .map(([key, value]) => `${value}`)
                .join(" • ")}
            </Text>
            <TouchableOpacity
              style={styles.clearButton}
              onPress={clearAllSelections}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </TouchableOpacity>
          </View>
        )} */}

        {/* Dynamic Options */}
        {product.options.map((option) => (
          <View key={option.type} style={styles.optionSection}>
            <Text style={styles.optionTitle}>
              {option.display_name}
              {selectedOptions[option.type] && (
                <Text style={styles.selectedValue}>
                  : {selectedOptions[option.type]}
                </Text>
              )}
            </Text>

            <View style={styles.optionValues}>
              {option.values.map((value) => {
                const isAvailable = isOptionAvailable(option.type, value.value);
                const isSelected = selectedOptions[option.type] === value.value;

                return (
                  <TouchableOpacity
                    key={value.value}
                    style={[
                      styles.optionButton,
                      isSelected && styles.optionButtonSelected,
                      !isAvailable && styles.optionButtonDisabled,
                    ]}
                    onPress={() => selectOption(option.type, value.value)}
                    disabled={!isAvailable}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        isSelected && styles.optionTextSelected,
                        !isAvailable && styles.optionTextDisabled,
                      ]}
                    >
                      {value.value}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ))}

        {hasCompleteSelection && currentCartItem && (
          <>
            <Text style={{ marginBottom: 4, color: "#333333" }}>
              Seletion Quantity
            </Text>
            <CartQuantity
              quantity={cartQuantity}
              onDecrement={handleDecrement}
              onIncrement={handleIncrement}
              min={1}
              max={selectedVariant?.stock}
              size="large"
            />
          </>
        )}
      </ScrollView>

      {/* Conditional Cart Controls */}
      {hasCompleteSelection && (
        <View style={styles.cartSection}>
          {currentCartItem ? (
            // Show quantity controls if item is in cart

            <>
              <View
                style={{
                  //borderTopWidth: 1,
                  padding: 10,
                  //borderColor: "#ced4da",
                }}
              >
                <View style={{ paddingBottom: 10 }}>
                  <Text>Almost sold out</Text>
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={{
                      width: 48,
                      height: 48,
                      alignItems: "center",
                      justifyContent: "center",
                      borderWidth: 1,
                      borderRadius: 28,
                      borderColor: "#33333349",
                    }}
                  >
                    <Ionicons
                      name="heart-outline"
                      size={35}
                      color={"#F67F00"}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.actionButton, styles.buyNowButton]}
                    onPress={handleBuyNow}
                  >
                    <Text style={styles.buyNowText}>Buy Now</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.actionButton, styles.addToMainCartButton]}
                    onPress={handleAddToMainCart}
                  >
                    {cartLoading ? (
                      <ActivityIndicator />
                    ) : (
                      <Text style={styles.addToMainCartText}>Add to Cart</Text>
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            </>
          ) : (
            selectedVariant.stock > 0 && (
              <TouchableOpacity
                style={styles.addToCartButton}
                onPress={handleAddToCart}
              >
                <Text style={styles.addToCartText}>Pick Item</Text>
              </TouchableOpacity>
            )
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  price: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  stock: {
    fontSize: 16,
    marginBottom: 16,
    fontWeight: "500",
  },
  inStock: {
    color: "green",
  },
  outOfStock: {
    color: "red",
  },
  selectionSummary: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    padding: 12,
    backgroundColor: "#f0f8ff",
    borderRadius: 8,
  },
  summaryText: {
    fontSize: 14,
    color: "#007AFF",
    flex: 1,
    fontWeight: "500",
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#ff3b30",
    borderRadius: 6,
  },
  clearButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "500",
  },
  optionSection: {
    marginBottom: 20,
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
  cartSection: {
    marginVertical: 10,
    //backgroundColor: "red",
    borderTopWidth: 1,
    padding: 10,
    borderColor: "#ced4da",
  },
  addToCartButton: {
    backgroundColor: "#f48c06",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  addToCartButtonOutOfStock: {
    backgroundColor: "#f48c06",
    opacity: 0.4,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  addToCartText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  quantitySection: {
    gap: 12,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
  },

  pickItText: {
    color: "#333",
    fontWeight: "500",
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
