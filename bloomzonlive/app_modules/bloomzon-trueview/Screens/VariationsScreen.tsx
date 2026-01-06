import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Modal,
  SafeAreaView,
  RefreshControl
} from "react-native";
import { PRIMARY_COLOR } from "../constant/colors";
import AddedtoCart from "../components/AddedtoCart";
import CustomHeader2 from "../components/CustomHeader2";
import { Ionicons } from "@expo/vector-icons";
import { TrueViewStream } from "../types/trueview.types";
import { Product } from "../../types/product.interface";
import { useLocalSearchParams } from "expo-router";
import { parse } from "bloomzonlive/logics/date";

const VariationsScreen = () => {
  const [activeTab, setActiveTab] = useState("16GB");
  const [modalVisible, setModalVisible] = useState(false);
  const [like, setLike] = useState(true);
      const [products,setProducts]=useState<Product[]>([]);
      const params=useLocalSearchParams();
      const { item } = params ? { item:parse(params.item) as TrueViewStream } : { item: undefined as TrueViewStream };
      
  const [quantities, setQuantities] = useState({
    ukBlack: 0,
    ukWhite: 0,
    auBlack: 0,
    auWhite: 0,
  });
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);

    // Simulate a network request
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };


  const handleQuantity = (key:any, type:any) => {
    setQuantities((prev:any) => ({
      ...prev,
      [key]: type === "plus" ? prev[key] + 1 : Math.max(0, prev[key] - 1),
    }));
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <CustomHeader2 title="Variations" />

      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#000"
          />
        }
      >
        {/* Product Info */}
        <View style={styles.productInfo}>
          <View style={styles.imageWrapper}>
            <Image
              source={require("../assets/icons/Apple-iPhone-14.png")}
              style={styles.productImage}
            />
          </View>

          <View>
            <Text style={styles.price}>₦12,000</Text>
            <Text style={styles.moq}>MOQ: 2 pieces</Text>
          </View>
          <View>
            <Text style={styles.price2}>₦12,000</Text>
            <Text style={styles.moq2}>MOQ: 2 pieces</Text>
          </View>
          <View>
            <Text style={styles.price3}>₦12,000</Text>
            <Text style={styles.moq3}>MOQ: 2 pieces</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <Text style={styles.ramText}>RAM</Text>
          {["16GB", "32GB"].map((tab) => (
            <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)}>
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && {
                    color: PRIMARY_COLOR,
                    borderBottomColor: PRIMARY_COLOR,
                    borderBottomWidth: 2,
                  },
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Storage & Color */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Storage Capacity & Color</Text>
          <Text style={styles.subTitle}>1TB</Text>

          {[
            { key: "ukBlack", label: "UK & Black" },
            { key: "ukWhite", label: "UK & White" },
            { key: "auBlack", label: "AU & Black" },
            { key: "auWhite", label: "AU & White" },
          ].map((item) => (
            <View key={item.key} style={styles.itemRow}>
              <Image
                source={require("../assets/icons/iphone-small.png")}
                style={styles.phoneImage}
              />
              <Text style={styles.itemLabel}>{item.label}</Text>
              <View style={styles.counter}>
                <TouchableOpacity
                  onPress={() => handleQuantity(item.key, "minus")}
                >
                  <Text style={styles.counterBtn}>-</Text>
                </TouchableOpacity>
                <Text style={styles.counterValue}>{(quantities as any)[item.key] as any}</Text>
                <TouchableOpacity
                  onPress={() => handleQuantity(item.key, "plus")}
                >
                  <Text style={styles.counterBtn}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View>
          <View style={styles.footerText}>
            <Text>Ship from: </Text>
            <Text style={styles.bold}>China</Text>
          </View>
          <View style={styles.footerText}>
            <Text>Shipping fee: </Text>
            <Text style={styles.bold}> EST. ₦2,000.97</Text>
          </View>
          <View style={styles.footerText}>
            <Text>Subtotal (1 type 1 item)</Text>
            <Text style={styles.bold}>₦19,990</Text>
          </View>
        </View>
        <View style={styles.footerButtons}>
          {/* Show modal when Add to Cart is pressed */}
          <TouchableOpacity
            style={styles.likeBtn}
            onPress={() => setLike(!like)}
          >
            {like ? (
              <Ionicons name="heart-outline" size={40} color="#555" />
            ) : (
              <Ionicons name="heart" size={40} color={PRIMARY_COLOR} />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.addToCart}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.addToCartText}>Add to cart</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.startOrder}>
            <Text style={styles.startOrderText}>Start Order</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Added to Cart Modal */}
      <AddedtoCart
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
  },
  headerTitle: { fontSize: 18, fontWeight: "bold" },
  close: { fontSize: 18 },
  productInfo: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 80,
    paddingBottom: 15,
  },
  imageWrapper: {
    alignItems: "center",
    padding: 10,
    backgroundColor: "#eee",
    borderRadius: 10,
    marginHorizontal: 15,
  },
  productImage: { width: 70, height: 70, marginRight: 10 },
  price: { fontSize: 16, color: "#F67F00", fontWeight: "bold" },
  price2: {
    fontSize: 16,
    color: "black",
    fontWeight: "bold",
    paddingHorizontal: 10,
  },
  price3: {
    fontSize: 16,
    color: "black",
    fontWeight: "bold",
    paddingHorizontal: 10,
  },
  moq: {
    fontSize: 12,
    color: "#F67F00",
    fontWeight: "bold",
  },
  moq2: {
    fontSize: 12,
    color: "black",
    paddingHorizontal: 10,
    fontWeight: "bold",
  },
  moq3: {
    fontSize: 12,
    color: "black",
    paddingHorizontal: 10,
    fontWeight: "bold",
  },
  tabs: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginTop: 10,
    borderBottomWidth: 1.5,
    borderColor: "#eee",
    // padding: 15,
    borderTopWidth: 1.5,
  },
  ramText: {
    fontSize: 16,
    marginRight: 15,
    borderRightWidth: 1.5,
    paddingRight: 15,
    borderColor: "#eee",
    paddingTop: 15,
    paddingBottom: 15,
  },
  tabText: {
    fontSize: 16,
    marginRight: 20,
    color: "#000",
    paddingTop: 15,
    paddingBottom: 15,
  },
  section: { padding: 15 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
    color: "#a59898ff",
    paddingTop: 10,
  },
  subTitle: { fontSize: 15, marginBottom: 10 },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    fontWeight: "bold",
    paddingTop: 5,
  },
  phoneImage: { width: 50, height: 50, marginRight: 10 },
  itemLabel: { flex: 1, fontSize: 14, fontWeight: "bold" },
  counter: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
  },
  counterBtn: {
    paddingHorizontal: 10,
    fontSize: 18,
    backgroundColor: "#eee",
    padding: 3,
  },
  counterValue: { paddingHorizontal: 10, fontSize: 16 },
  footer: { borderTopWidth: 1, borderColor: "#eee", padding: 15 },
  footerText: {
    padding: 5,
    fontSize: 13,
    marginBottom: 3,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  bold: { fontWeight: "bold" },
  footerButtons: { flexDirection: "row", marginTop: 10 },
  likeBtn: { marginRight: 10 },
  addToCart: {
    flex: 1,
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    borderRadius: 5,
    padding: 12,
    marginRight: 10,
    alignItems: "center",
  },
  addToCartText: { color: PRIMARY_COLOR, fontWeight: "bold" },
  startOrder: {
    flex: 1,
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 5,
    padding: 12,
    alignItems: "center",
  },
  startOrderText: { color: "#fff", fontWeight: "bold" },
});

export default VariationsScreen;
