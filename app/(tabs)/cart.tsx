import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  SectionList,
  Pressable,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { useFocusEffect, useNavigation, useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import {
  selectAreAllItemsSelected,
  selectCartTotalItems,
  selectCartTotalValue,
  selectSelectedItems,
  selectSelectedItemsTotalQuantity,
  selectSelectedItemsTotalValue,
} from "util/selectors/cart";
import { AppDispatch, RootState } from "Redux/store";
import { splitCartBySource } from "components/cart/cartSplitter";
import RetailerCartItem from "components/RetailerCartItem";
import { syncCartWithServer } from "Redux/thunks/cart.thunks";
import {
  clearCart,
  moveToCart,
  selectAllItems,
  toggleItemSelection,
  unselectAllItems,
} from "Redux/slices/cart/cart.slice";

export default function Cart() {
  const dispatch = useDispatch<AppDispatch>();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const navigation = useNavigation();
  const userID = useSelector((data: any) => data.appState.userID);
  const mainCart = useSelector((state: RootState) => state.cartV2.mainCart);
  //const totalItems = useSelector(selectCartTotalItems("mainCart"));
  //const totalValue = useSelector(selectCartTotalValue("mainCart"));
  const selectedItems = useSelector(selectSelectedItems);
  const selectedItemsTotalQty = useSelector(selectSelectedItemsTotalQuantity);

  const areAllSelected = useSelector(selectAreAllItemsSelected);
  const selectedItemsTotal = useSelector(selectSelectedItemsTotalValue);

  const cartLoading = useSelector(
    (state: RootState) => state.cartV2.cartLoading.sync
  );
  const cartError = useSelector((state: RootState) => state.cartV2.error);
  const [refreshing, setRefreshing] = React.useState(false);

  // Split cart by subdomain and format for SectionList
  const cartSections = splitCartBySource(mainCart);

  const sections = [
    {
      title: "Retailer",
      data: cartSections.retailer,
    },
    {
      title: "Manufacturer",
      data: cartSections.manufacturer,
    },
    {
      title: "Grocery",
      data: cartSections.grocery,
    },
    {
      title: "Other",
      data: cartSections.other,
    },
  ].filter((section) => section.data.length > 0);

  const handleRefresh = async () => {
    setRefreshing(true);
    // Add refresh logic here (re-sync cart from server)
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      // fallback route if no history
      // you can change this to your main route
      navigation.navigate("index" as never);
    }
  };

  const ProceedToChechout = () => {
    if (selectedItems?.length > 0) {
      dispatch(clearCart("checkoutCart"));

      dispatch(
        moveToCart({
          fromCart: "mainCart",
          toCart: "checkoutCart",
          items: selectedItems,
        })
      );

      router.push("/Checkout");
      return;
    }
    Alert.alert("Please select the items you want to checkout");
  };

  const fetchCart = React.useCallback(async () => {
    if (!userID) return;

    try {
      await dispatch(syncCartWithServer(userID)).unwrap();
      console.log("Cart synced successfully");
    } catch (error) {
      if (error.payload !== "Failed to sync cart") {
        console.error("Error fetching cart:", error);
      }
    }
  }, [userID, dispatch]);

  const toggleSelectAll = () => {
    if (selectedItems.length === mainCart.length) {
      dispatch(unselectAllItems());
    } else {
      dispatch(selectAllItems());
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      console.log("Cart tab focused");
      fetchCart();
    }, [fetchCart])
  );

  if (cartLoading) {
    return (
      <View
        style={[
          styles.container,
          { paddingTop: insets.top, justifyContent: "center" },
        ]}
      >
        <ActivityIndicator size="large" color="rgb(255,145,0)" />
      </View>
    );
  }

  if (cartError) {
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

  if (mainCart.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <MaterialCommunityIcons
          name="cart"
          size={100}
          color="rgb(255,145,0)"
          style={styles.icon}
        />
        <Text style={styles.title}>No itmes</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="rgb(255,145,0)" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cart</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Selected Count */}
        {/* {selectedItems.length > 0 && (
          <View style={{}}>
            <Text style={{}}>
              {selectedItems.length} item{selectedItems.length !== 1 ? "s" : ""}{" "}
              selected
            </Text>
            <Text style={{}}>₦{selectedItemsTotal.toFixed(2)}</Text>
          </View>
        )} */}

        <Pressable
          onPress={toggleSelectAll}
          style={{
            backgroundColor: "#f1faee",
            width: "100%",
            flexDirection: "row",
            alignItems: "center",
            padding: 11,
            gap: 8,
          }}
        >
          <MaterialIcons
            name={
              areAllSelected ? "radio-button-checked" : "radio-button-unchecked"
            }
            size={25}
            color="#ff9d5cff"
          />
          <Text style={{ fontSize: 16 }}>Select all</Text>
        </Pressable>

        <SectionList
          sections={sections}
          keyExtractor={(item, index) => item.id + "" + index}
          // Render section headers
          // renderSectionHeader={({ section: { title, data } }) => (
          //   <View style={styles.sectionHeader}>
          //     <Text style={styles.sectionTitle}>{title}</Text>
          //     <Text style={styles.sectionCount}>({data.length} items)</Text>
          //   </View>
          // )}
          // Conditionally render item based on section title
          renderItem={({ item, section }) => {
            if (section.title === "Retailer") {
              return (
                <RetailerCartItem
                  item={item}
                  isSelected={selectedItems?.includes(item.id)}
                  onToggleSelection={(itemId: number) =>
                    dispatch(toggleItemSelection(itemId))
                  }
                />
              );
            } else if (section.title === "Manufacturer") {
              //return <MainCartItem item={item} />;
            } else if (section.title === "Grocery") {
              //return <MainCartItem item={item} />;
            } else {
              //return <MainCartItem item={item} />; // Default for "Other"
            }
          }}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />

        {/* Summary section */}
        {/* <Pressable onPress={toggleSelectAll} style={styles.summaryContainer}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Items:</Text>
            <Text style={styles.summaryValue}>{totalItems}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Amount:</Text>
            <Text style={styles.summaryValue}>₦{totalValue.toFixed(2)}</Text>
          </View>
        </Pressable> */}
      </View>

      <View style={styles.summaryContainer}>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text>Subtotal</Text>
          <Text>₦{selectedItemsTotal.toFixed(2)}</Text>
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
            Proceed to checkout ({selectedItemsTotalQty} item
            {selectedItemsTotalQty !== 1 ? "s" : ""})
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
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
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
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
  checkoutButton: {
    padding: 14,
    backgroundColor: "rgb(255,145,0)",
    borderRadius: 6,
    marginTop: 10,
    alignItems: "center",
    height: 55,
    justifyContent: "center",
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

  // ///////////
  listContent: {
    paddingBottom: 100,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  sectionCount: {
    fontSize: 14,
    color: "#666",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#666",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#999",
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
});
