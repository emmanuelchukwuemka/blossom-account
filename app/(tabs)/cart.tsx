import React, { useCallback, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SectionList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import {
  useGetCartQuery,
  useSelectAllMutation,
} from "../../Redux/Stores/cartApi";
import CartItem from "../cart/cartItem";
import CartHeader from "../cart/cartHeader";
import { cartTotal } from "../cart/cartTotal";
import { useDispatch, useSelector } from "react-redux";
import SkeletonCartItem from "../cart/cartSkeleton";
import LoginRedirect from "../../components/LoginRedirect";
import { convertFromUSD } from "../../components/CurrencyConverter";
import { NumberFormatter } from "../../components/NumberFormerter";
import {
  selectCartCurrencySymbol,
  selectCartError,
  selectCartItems,
  selectCartLoader,
  selectCartTotalItems,
  selectSelectedItems,
  selectSelectedItemsTotalQuantity,
  selectSelectedItemsTotalValue,
} from "util/selectors/cart";
import { splitCartBySource } from "components/cart/cartSplitter";
import { syncCartWithServer } from "Redux/thunks/cart.thunks";
import { uniqueProduct } from "components/cart/CartItemGrouper";
import RetailerCartItem from "components/cart/items/RetailerCartItem";
import { router, useFocusEffect } from "expo-router";
import { selectCurrency } from "util/selectors/currency";
import Colors from "constants/Colors";
import {
  cleanupSelectedItems,
  clearCart,
  moveToCart,
  selectAllItems,
  toggleItemSelection,
  unselectAllItems,
} from "Redux/slices/cart";
import { SafeAreaView } from "react-native-safe-area-context";
import { formatMoney } from "util/helper/Helper";

const Cart = () => {
  const dispatch = useDispatch<any>();
  const isLoggedIn = useSelector((state: any) => state.appState.isLoggedIn);
  const userId = useSelector((state: any) => state.appState.userID);
  const userCurrency = useSelector(selectCurrency);
  const currencySymbol = useSelector(selectCartCurrencySymbol);

  const mainCart = useSelector(selectCartItems("mainCart"));
  const cartLoader = useSelector(selectCartLoader);
  const cartError = useSelector(selectCartError);
  const selectedItems = useSelector(selectSelectedItems);
  const totalItems = useSelector(selectCartTotalItems("mainCart"));
  const [refreshing, setRefreshing] = React.useState(false);
  const { manufacturer, retailer } = splitCartBySource(mainCart);
  const targetCurrency = useSelector(selectCurrency);
  const selectedItemsTotalQty = useSelector(selectSelectedItemsTotalQuantity);
  const subTotal = useSelector(selectSelectedItemsTotalValue);
  const isInitialMount = useRef(true);
  const allSelected =
    mainCart.length > 0 && selectedItems.length === mainCart.length;

  const handleRefresh = async () => {
    setRefreshing(true);
    fetchCart();
  };

  const sections = [
    {
      title: "Retailer",
      data: retailer,
    },
    {
      title: "Manufacturer",
      data: uniqueProduct(manufacturer),
    },
  ].filter((section) => section.data.length > 0);

  const fetchCart = React.useCallback(async () => {
    if (!userId) return;

    try {
      await dispatch(
        syncCartWithServer({ userId, currency: targetCurrency }),
      ).unwrap();
      console.log("Cart synced successfully");
    } catch (error) {
      if (error.payload !== "Failed to sync cart") {
        console.error("Error fetching cart:", error);
      }
    } finally {
      setRefreshing(false);
    }
  }, [userId, dispatch]);

  const ProceedToChechout = () => {
    if (selectedItems?.length > 0) {
      dispatch(clearCart("checkoutCart"));

      dispatch(
        moveToCart({
          fromCart: "mainCart",
          toCart: "checkoutCart",
          items: selectedItems,
        }),
      );

      router.push("/Checkout");
      return;
    }
    Alert.alert("Please select the items you want to checkout");
  };

  React.useEffect(() => {
    dispatch(cleanupSelectedItems());
  }, [mainCart.length]);

  useFocusEffect(
    useCallback(() => {
      if (!isInitialMount.current) {
        fetchCart();
      } else {
        fetchCart();
      }
    }, [targetCurrency]),
  );

  if (cartLoader.sync) {
    return (
      <View style={[styles.container, { justifyContent: "center" }]}>
        <ActivityIndicator size="large" color={Colors.appColor} />
      </View>
    );
  }

  if (cartError && userId) {
    return (
      <View style={styles.centerContainer}>
        <Text>Failed to load cart</Text>
        <Text>{cartError}</Text>
        <TouchableOpacity onPress={fetchCart}>
          <Text>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.appBody }}
      edges={["top"]}
    >
      <View style={styles.container}>
        {/* Header */}
        <CartHeader
          count={totalItems}
          allSelected={allSelected}
          onSelectAll={(value) => {
            if (allSelected) {
              dispatch(unselectAllItems());
            } else {
              dispatch(selectAllItems());
            }
          }}
        />

        <SectionList
          sections={sections}
          renderItem={({ item, section }) => {
            if (section.title === "Retailer") {
              return (
                <RetailerCartItem
                  item={item}
                  isSelected={selectedItems.includes(item.id)}
                  onToggle={() => {
                    console.log("item=>", JSON.stringify(item, null, 2));
                    dispatch(toggleItemSelection(item.id));
                  }}
                />
              );
            }
          }}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ marginTop: 5 }} />}
        />
      </View>
      {mainCart.length > 0 && (
        <View style={styles.summaryContainer}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 10,
            }}
          >
            <Text
              onPress={() => console.log("userCurrency=>", userCurrency)}
              style={{ fontWeight: "bold", fontSize: 16 }}
            >
              Subtotal
            </Text>
            <Text style={{ fontWeight: "bold", fontSize: 16 }}>
              {formatMoney(currencySymbol, subTotal)}
            </Text>
          </View>
          <TouchableOpacity
            style={[
              styles.checkoutButton,
              selectedItemsTotalQty === 0 && styles.disabledButton,
            ]}
            onPress={ProceedToChechout}
            disabled={selectedItemsTotalQty === 0}
          >
            <Text
              style={[
                selectedItemsTotalQty === 0
                  ? styles.disabledText
                  : styles.buttonText,
              ]}
            >
              {selectedItemsTotalQty === 0
                ? `Select item to checkout`
                : `Proceed to checkout (${selectedItemsTotalQty} item${selectedItemsTotalQty !== 1 ? "s" : ""})`}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  listContent: {
    //paddingHorizontal: 12,
    paddingBottom: 10,
  },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
  },

  subtotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  subtotalLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111",
  },

  subtotalAmount: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
  },

  checkoutButton: {
    backgroundColor: Colors.appColor,
    borderRadius: 5,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  checkoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  summaryContainer: {
    backgroundColor: "white",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
    color: "#666",
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  disabledButton: {
    backgroundColor: "#ccc",
    opacity: 0.6,
  },
  disabledText: {
    color: "#666",
  },
  buttonText: {
    color: "#fff",
    letterSpacing: 0.5,
    fontWeight: "500",
  },
});
