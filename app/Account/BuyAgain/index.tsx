import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useSelector } from "react-redux";

import BuyAginService from "../../../services/BuyAgain/BuyAgain";
import Header from "../Header";

import { useAddToCartMutation } from "../../../Redux/Stores/cartApi";

/* ================= TYPES ================= */

interface Currency {
  symbol: string;
  code: string;
}

interface ProductMedia {
  url: string;
}

export interface BuyAgainItem {
  id: number;
  name: string;
  base_price: string;
  currency: Currency;
  productMedia: ProductMedia[];
}

/* ================= COMPONENT ================= */

const BuyAgainScreen: React.FC = () => {
  const router = useRouter();
  const userID = useSelector((state: any) => state.appState.userID);

  const [addToCart] = useAddToCartMutation();

  const [items, setItems] = useState<BuyAgainItem[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔥 Track which product is loading
  const [loadingProductId, setLoadingProductId] = useState<number | null>(null);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const response = await BuyAginService.getItems({ userID });
      setItems(response.data);
    } catch (error) {
      console.error("Failed to fetch buy again items", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBuyNow = (productId: number) => {
    router.push({
      pathname: "../../ProductDetails/[productId]",
      params: { productId },
    });
  };

  /* ================= RENDER ITEM ================= */

  const renderItem = ({ item }: { item: BuyAgainItem }) => {
    const isAdding = loadingProductId === item.id;

    const handleAddToCart = async () => {
      if (!userID || !item?.id) {
        Alert.alert("Error", "Invalid user or product");
        return;
      }

      setLoadingProductId(item.id);

      const payload = {
        product_id: Number(item.id),
        product_title: item.name,
        product_image: item.productMedia?.[0]?.url ?? "",
        product_price: Number(item.base_price),
        product_variation: {},
        quantity: 1,
      };

      try {
        await addToCart({
          userId: Number(userID),
          product: payload,
        }).unwrap();
      } catch {
        Alert.alert("Error", "Failed to add to cart");
      } finally {
        setLoadingProductId(null);
      }
    };

    const image =
      item.productMedia?.[0]?.url ??
      "https://via.placeholder.com/150";

    return (
      <View style={styles.card}>
        {/* Image */}
        <View style={styles.imageWrapper}>
          <Image source={{ uri: image }} style={styles.image} />
        </View>

        {/* Info */}
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={2}>
            {item.name}
          </Text>

          <Text style={styles.price}>
            {item.currency?.symbol ?? "₦"}
            {Number(item.base_price).toLocaleString()}
          </Text>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.buyNow}
              onPress={() => handleBuyNow(item.id)}
            >
              <Text style={styles.buyNowText}>Buy Now</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cartBtn}
              onPress={handleAddToCart}
              disabled={isAdding}
            >
              {isAdding ? (
                <ActivityIndicator size="small" color="#F67F00" />
              ) : (
                <Text style={styles.cartText}>Add to Cart</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  /* ================= SKELETON ================= */

  const Skeleton = () => (
    <View style={styles.skeletonCard}>
      <View style={styles.skeletonImage} />
      <View style={{ flex: 1 }}>
        <View style={styles.skeletonLine} />
        <View style={[styles.skeletonLine, { width: "60%" }]} />
      </View>
    </View>
  );

  /* ================= UI ================= */

  return (
    <View style={styles.container}>
      <Header title="Buy Again" />

      {loading ? (
        <>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} />
          ))}
        </>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 30 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No items to buy again
            </Text>
          }
        />
      )}
    </View>
  );
};

export default BuyAgainScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 14,
    padding: 12,
    elevation: 2,
  },

  imageWrapper: {
    width: 90,
    height: 90,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#F3F4F6",
    marginRight: 12,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  info: {
    flex: 1,
    justifyContent: "space-between",
  },

  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },

  price: {
    fontSize: 15,
    fontWeight: "700",
    color: "#000",
    marginVertical: 6,
  },

  actions: {
    flexDirection: "row",
    gap: 10,
  },

  buyNow: {
    backgroundColor: "#F67F00",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },

  buyNowText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },

  cartBtn: {
    borderWidth: 1,
    borderColor: "#F67F00",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    minWidth: 90,
    alignItems: "center",
    justifyContent: "center",
  },

  cartText: {
    color: "#F67F00",
    fontSize: 13,
    fontWeight: "600",
  },

  skeletonCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 14,
    padding: 12,
  },

  skeletonImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
    backgroundColor: "#E5E7EB",
    marginRight: 12,
  },

  skeletonLine: {
    height: 14,
    backgroundColor: "#E5E7EB",
    borderRadius: 6,
    marginBottom: 8,
    width: "80%",
  },

  emptyText: {
    textAlign: "center",
    marginTop: 80,
    color: "#9CA3AF",
  },
});