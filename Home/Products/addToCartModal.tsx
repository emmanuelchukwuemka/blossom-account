import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Modal,
  Pressable,
  ActivityIndicator,
  FlatList,
  DeviceEventEmitter,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { setAddToCartModalVisible } from "../../Redux/Stores/appSettings";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ProductService from "services/products/productServices";
import Cart from "components/cart/Cart";
import { ProductOptions } from "components/cart/ProductOptions";
import ModalBox from "components/modals/ModalBox";
import { Image } from "expo-image";
import { deepMediaExtractor } from "util/helper/imgaeExtractor/deepMediaExtractor";
import {
  calculateCartSummary,
  createInstantCartItem,
  CurrencyHelper,
  findCurrentVariant,
  formatMoney,
} from "util/helper/Helper";
import VariantItem from "components/cart/VariantItem";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import Colors from "constants/Colors";
import { CartQuantity } from "components/cart/buttons/CartQuantity";
import {
  selectCartItemByVariant,
  selectCartItemQuantity,
  selectCartItems,
  selectCartLoading,
} from "util/selectors/cart";
import { addToCart, removeFromCart, updateCartItem } from "Redux/slices/cart";
import { selectUserId } from "util/selectors/user";
import { addToMainCartWithSync } from "Redux/thunks/cart.thunks";
import { CartService } from "services/cart/cartService";
import { selectCurrency } from "util/selectors/currency";

const AddToCartModal = () => {
  const dispatch = useDispatch<any>();
  const insets = useSafeAreaInsets();
  const userID = useSelector(selectUserId);
  const currency = useSelector(selectCurrency);
  const [product, setProduct] = useState<any>(null);
  const [selections, setSelections] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const instantCart = useSelector(selectCartItems("instantCart"));
  const cartLoading = useSelector(selectCartLoading);
  const { distinctItems, totalQuantity, subtotal } =
    calculateCartSummary(instantCart);
  const instantCartItem = useSelector(
    selectCartItemByVariant(
      "instantCart",
      product?.id,
      selectedVariant?.id || 0,
    ),
  );
  const cartQuantity = useSelector(
    selectCartItemQuantity(
      "instantCart",
      product?.id,
      selectedVariant?.id || 0,
    ),
  );
  const [tempId, setTempId] = useState<number>();
  const [isBusy, setIsBusy] = useState(false);
  const { images } = deepMediaExtractor(product);
  const symbol = CurrencyHelper.getTargetSymbol(product);
  const variantPrice = CurrencyHelper.convertPrice(
    selectedVariant?.price_offset,
    product,
  );

  const totalPrice = React.useMemo(() => {
    const base = parseFloat(product?.base_price ?? "0") || 0;
    const offset = variantPrice || 0;
    return base + offset;
  }, [product?.base_price, selectedVariant?.price_offset]);

  const modalVisible = useSelector(
    (data: any) => data.appState.addToCartmodalVisible,
  );

  const fetchProductData = async (id: number) => {
    console.log("Fetching product data for ID:", id);
    setIsBusy(true);
    try {
      const response = await CartService.getCartProduct(id, currency, {
        includeMedia: true,
        includeOptions: true,
        includeVariants: true,
      });
      if (response) {
        //console.log("ProductX=>", JSON.stringify(response, null, 2));
        setProduct((response as any).data);
      } else {
        console.log("No product data found");
      }
    } catch (error) {
      console.log("Oops", error?.response?.data || error?.message);
      //dispatch(setAddToCartModalVisible(false));
    } finally {
      setIsBusy(false);
    }
  };

  const handleAddToInstantCart = () => {
    if (!selectedVariant?.id) {
      return;
    }
    if (cartQuantity >= selectedVariant?.stock) {
      return;
    }
    try {
      const cartItem = createInstantCartItem(product, selectedVariant, 1);
      dispatch(addToCart({ cartType: "instantCart", item: cartItem }));
    } catch (error: any) {
      alert(error.message);
    }
  };

  // Decrement/delete from instant cart
  const decrementInstantCart = () => {
    if (instantCartItem && cartQuantity > 1) {
      dispatch(
        updateCartItem({
          cartType: "instantCart",
          cartItemId: instantCartItem?.id,
          quantity: cartQuantity - 1,
        }),
      );
    } else if (instantCartItem && cartQuantity === 1) {
      dispatch(
        removeFromCart({
          cartType: "instantCart",
          cartItemId: instantCartItem?.id,
        }),
      );
    }
  };

  const handleAddToMainCart = async () => {
    if (!selectedVariant?.id) {
      //Alert.alert("Please select a valid product variant");
      return;
    }
    if (!userID || !instantCart || instantCart.length === 0) {
      Alert.alert("Error", "No items to add");
      return;
    }

    try {
      // Add ALL items first
      const addPromises = instantCart.map((item) =>
        dispatch(
          addToMainCartWithSync({
            userId: userID,
            item: item,
          }),
        ).unwrap(),
      );

      await Promise.all(addPromises);

      // Then clear instantCart all at once
      instantCart.forEach((item) => {
        dispatch(
          removeFromCart({
            cartType: "instantCart",
            cartItemId: item.id,
          }),
        );
      });

      Alert.alert("Success", `Items added to cart successfully!`);
      dispatch(setAddToCartModalVisible(false));
    } catch (error) {
      Alert.alert("Error", "Failed to add items to cart");
      console.error("Failed to add to main cart:", error);
    }
  };

  React.useEffect(() => {
    modalVisible && fetchProductData(tempId);
  }, [modalVisible, tempId]);

  React.useEffect(() => {
    const subscription = DeviceEventEmitter.addListener(
      "productInfo",
      (data) => {
        setTempId(data.productId);
      },
    );
    return () => subscription.remove();
  }, []);

  React.useEffect(() => {
    if (product?.variants?.length > 0) {
      const firstVariant = product.variants[0];
      setSelections(firstVariant.options);
      setSelectedVariant(firstVariant);
    }
  }, [product]);

  React.useEffect(() => {
    setSelectedVariant(findCurrentVariant(product, selections));
  }, [selections]);

  // Components
  const ProductImages = () => (
    <View style={{ paddingHorizontal: 10 }}>
      <FlatList
        data={images}
        //keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable
            style={styles.productImagesWrapper}
            onPress={() => console.log(JSON.stringify(product, null, 2))}
          >
            <Image
              source={{ uri: item }}
              style={{ width: 100, height: 100, margin: 5 }}
              contentFit="cover"
            />
          </Pressable>
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ marginHorizontal: 3 }} />}
      />
    </View>
  );

  const ProductBasicInfo = () => (
    <View style={{ padding: 10 }}>
      <Text style={{ fontSize: 16 }} numberOfLines={1}>
        {product?.name}
      </Text>

      <Text style={styles.price}>{formatMoney(symbol, totalPrice)}</Text>
    </View>
  );

  return (
    <ModalBox
      visible={modalVisible}
      onClose={() => dispatch(setAddToCartModalVisible(false))}
      position="bottom"
      height={"80%"}
    >
      <View style={{ position: "absolute", top: -10, right: 0 }}>
        <Cart />
      </View>

      {isBusy || !product ? (
        <View
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
          <ActivityIndicator size="large" color="#FF6B35" />
        </View>
      ) : (
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          <ProductImages />
          <ProductBasicInfo />
          {product.options.map((option: any) => {
            const { id } = option;
            return (
              <View key={id} style={{ marginBottom: 20 }}>
                <VariantItem
                  product={product}
                  option={option}
                  selections={selections}
                  setSelections={setSelections}
                  selectedVariant={selectedVariant}
                />
              </View>
            );
          })}
        </ScrollView>
      )}
      {product?.id && !isBusy && (
        <>
          <View style={{ padding: 10 }}>
            <CartQuantity
              quantity={cartQuantity}
              onDecrement={decrementInstantCart}
              onIncrement={handleAddToInstantCart}
              selectedVariant={selectedVariant}
              min={1}
              max={selectedVariant?.stock}
              size="large"
            />
          </View>
          <View
            style={{
              borderTopWidth: 1,
              padding: 10,
              borderColor: "#ced4da",
            }}
          >
            <View style={{ paddingBottom: 10, alignItems: "center" }}>
              {selectedVariant ? (
                selectedVariant?.stock < 1 ? (
                  <Text>Sorry this selection is out of stock</Text>
                ) : selectedVariant?.stock <= 10 ? (
                  <View style={styles.rushHour}>
                    <MaterialCommunityIcons
                      name="timer-sand"
                      size={18}
                      color="black"
                    />
                    <Text>Hurry!</Text>
                    <Text style={{ color: Colors.appColor }}>
                      Almost sold out
                    </Text>
                    <Text>and</Text>
                    <Text style={{ color: Colors.appColor }}>
                      in 123 buyers cart
                    </Text>
                  </View>
                ) : (
                  <View>
                    <Text>Everything is supper okay here</Text>
                  </View>
                )
              ) : (
                <Text>Oops, looks like this variant is not available</Text>
              )}
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.addToFavButton}>
                <Ionicons
                  name="heart-outline"
                  size={35}
                  color={Colors.appColor}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.actionButton,
                  styles.buyNowButton,
                  (!selectedVariant?.id || selectedVariant?.stock < 1) && {
                    backgroundColor: "#ccc",
                    borderColor: "#ccc",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.buyNowText,
                    (!selectedVariant?.id || selectedVariant?.stock < 1) && {
                      backgroundColor: "#ccc",
                      color: "#fff",
                    },
                  ]}
                >
                  Buy Now
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.actionButton,
                  styles.addToMainCartButton,
                  (!selectedVariant?.id || selectedVariant?.stock < 1) && {
                    backgroundColor: "#ccc",
                  },
                ]}
                onPress={handleAddToMainCart}
              >
                {cartLoading ? (
                  <ActivityIndicator size={20} color={"#fff"} />
                ) : (
                  <Text style={{ color: "#fff", fontSize: 16 }}>
                    Add to cart
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </ModalBox>
  );
};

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

export default AddToCartModal;

//
