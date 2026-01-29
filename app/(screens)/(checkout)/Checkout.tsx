import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartTotalValue,
  selectCartTotalItems,
} from "../../../util/selectors/cart";
import {
  getSubdomainDisplayName,
  splitCartBySource,
} from "components/cart/cartSplitter";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import OrderService from "services/order";
import { setLoading } from "Redux/slices/loader/loading.slice";
import { useLoading } from "util/hooks/loader/Index";
import { selectUserId } from "util/selectors/user";
import { RootState } from "Redux/store";

const Checkout = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const userId = useSelector(selectUserId);
  const checkoutItems = useSelector(
    (state: RootState) => state.cart.checkoutCart,
  );
  const placeOrder = useLoading("placeOrder");
  //const userID = useSelector((state: RootState) => state.appState.userID);
  const Address = useSelector((data: RootState) => data.appState.Address);
  const AddressId = useSelector((data: RootState) => data.appState.AddressId);
  const totalItems = useSelector(selectCartTotalItems("checkoutCart"));
  const totalValue = useSelector(selectCartTotalValue("checkoutCart"));

  //const cartSections = splitCartBySource(checkoutItems);

  const placeOrderFromCart = async () => {
    if (totalItems < 1 || !totalValue) {
      return Alert.alert("", "Unknown order payload, please restart your app");
    }

    dispatch(setLoading(["placeOrder", true]));

    try {
      // Convert cart items to order items
      const orderItems = checkoutItems.map((item) => ({
        product_id: item.product.id,
        variant_id: item.variant.id,
        sku: item.variant?.sku,
        quantity: item.quantity,
      }));

      const orderData = OrderService.prepareOrderData(
        userId,
        AddressId,
        orderItems,
      );

      const result = await OrderService.placeOrder(orderData);
      if (result.success && result.data) {
        console.log("Order res=>", result.data);

        // Navigate to payment with order data
        // router.push({
        //   pathname: "/Payment",
        //   params: {
        //     orderData: JSON.stringify(result.data),
        //   },
        // });
      }

      return result;
    } catch (error: any) {
      console.error("Error placing order from cart:", error);
      throw error;
    } finally {
      dispatch(setLoading(["placeOrder", false]));
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#f48c06" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.container}>
        {/* Checkout Items List */}
        {/* <View style={styles.itemsSection}>
          <Text style={styles.sectionTitle}>Order Summary</Text>

          {Object.entries(cartSections).map(([subdomain, items]) => {
            if (items.length === 0) return null;

            return (
              <View key={subdomain} style={styles.storeSection}>
                <Text style={styles.storeName}>
                  {getSubdomainDisplayName(subdomain)}
                </Text>

                {items.map((item) => (
                  <CheckoutItem key={item.id} item={item} />
                ))}
              </View>
            );
          })}
        </View> */}

        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#fff",
            height: "100%",
          }}
        >
          <Text style={styles.sectionTitle}>Order Summary</Text>
        </View>

        {/* Order Summary */}
        {/* <View style={styles.summarySection}>
            <Text style={styles.summaryTitle}>Delivery Details</Text>

            <View
              style={[
                styles.summaryRow,
                { flexDirection: "column", alignItems: "flex-start" },
              ]}
            >
              <Text style={{ fontWeight: "bold", fontSize: 16, color: "teal" }}>
                Address: {Address}
              </Text>
              <Text
                style={{
                  fontWeight: "bold",
                  fontSize: 18,
                  color: "blue",
                  marginTop: 10,
                }}
              >
                ID: {AddressId}
              </Text>
            </View>
          </View> */}

        {/* Order Summary */}
        {/* <View style={styles.summarySection}>
            <Text style={styles.summaryTitle}>Order Summary</Text>

            <View style={styles.summaryRow}>
              <Text>Items ({totalItems}):</Text>
              <Text>₦{totalValue.toFixed(2)}</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text>Shipping:</Text>
              <Text>₦0.00</Text>
            </View>

            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalText}>Total:</Text>
              <Text style={styles.totalText}>₦{totalValue.toFixed(2)}</Text>
            </View>
          </View> */}
      </View>
      {/* Checkout Button */}

      <View style={styles.placeOrderButtonWrapper}>
        {placeOrder ? (
          <View style={styles.placeOrderButton}>
            <ActivityIndicator color={"#fff"} />
          </View>
        ) : (
          <TouchableOpacity
            onPress={placeOrderFromCart}
            style={styles.placeOrderButton}
          >
            <Text style={styles.placeOrderText}>Continue to Payment</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* <View style={styles.placeOrderButtonWrapper}>
        <TouchableOpacity
          onPress={placeOrderFromCart}
          style={styles.placeOrderButton}
        >
          <Text style={styles.placeOrderText}>Continue to Payment</Text>
        </TouchableOpacity>
      </View> */}

      {/* {createPayment ? (
        <View style={styles.button}>
          <ActivityIndicator color={"#fff"} />
        </View>
      ) : (
        <TouchableOpacity onPress={createTxnRef} style={styles.button}>
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      )} */}
    </SafeAreaView>
  );
};

// Simple checkout item component
const CheckoutItem = ({ item }) => (
  <Pressable
    onPress={() => console.log(JSON.stringify(item, null, 2))}
    style={styles.checkoutItem}
  >
    <Image source={{ uri: item.product.image }} style={styles.itemImage} />
    <View style={styles.itemDetails}>
      <Text style={styles.itemName}>{item.product.name}</Text>
      <Text style={styles.itemVariant}>
        {Object.values(item.variant.options).join(" • ")}
      </Text>
      <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
    </View>
    <Text style={styles.itemPrice}>
      ₦{(item.price * item.quantity).toFixed(2)}
    </Text>
  </Pressable>
);

export default Checkout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  itemsSection: {},
  sectionTitle: {},
  storeSection: {},
  storeName: {},
  summarySection: {
    backgroundColor: "#fff",
    padding: 10,
    marginHorizontal: 10,
    marginVertical: 5,
  },
  summaryTitle: {
    fontWeight: "bold",
    fontSize: 20,
    letterSpacing: 1,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  totalRow: {},
  totalText: {},
  placeOrderButtonWrapper: {
    // backgroundColor: "#fff",
    // padding: 15,
    //

    bottom: "5%",

    backgroundColor: "white",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  placeOrderButton: {
    backgroundColor: "#f48c06",
    height: 55,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
  },
  placeOrderText: {
    color: "#fff",
    letterSpacing: 0.5,
    fontWeight: "500",
  },
  checkoutItem: {},
  itemImage: {
    width: 70,
    aspectRatio: 1,
    borderRadius: 3,
  },
  itemDetails: {},
  itemName: {},
  itemVariant: {},
  itemQuantity: {},
  itemPrice: {},
});
