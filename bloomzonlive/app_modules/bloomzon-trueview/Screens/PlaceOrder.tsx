// Screens/PlaceOrder.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  SafeAreaView,
  TextInput,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import DiscountPopup from "../components/DiscountPopup";
import { GENERAL, PRIMARY_COLOR, TEAL } from "../constant/colors";
import CustomHeader from "../components/CustomHeader";

const PlaceOrder = ({ navigation }:{navigation:any}) => {
  const [blueQty, setBlueQty] = useState(1);
  const [brownQty, setBrownQty] = useState(1);
  const [showPopup, setShowPopup] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <CustomHeader title="Place Order" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 80 }}
      >
        {/* Info banner */}
        <View style={styles.banner}>
          <MaterialIcons name="verified-user" size={18} color="#00C853" />
          <Text style={styles.bannerText}>
            Trade assurance protects your Bloomzon orders for free
          </Text>
        </View>

        {/* Ship To Card */}
        <TouchableOpacity
          onPress={() => navigation.navigate("ChangeAddress")}
          style={styles.card}
        >
          <View style={styles.cardRow}>
            <Text style={styles.shipTxt}>Ship to</Text>
            <MaterialIcons
              name="keyboard-arrow-right"
              size={22}
              color="#555"
              style={styles.cardArrow}
            />
          </View>
          <View style={styles.cardRow}>
            <Ionicons name="person-circle-outline" size={20} color="#333" />
            <Text style={styles.cardText}>IOU PLC</Text>
          </View>
          <View style={styles.cardRow}>
            <Ionicons name="call-outline" size={20} color="#333" />
            <Text style={styles.cardText}>645363534</Text>
          </View>
          <View style={styles.cardRow}>
            <Ionicons name="location-outline" size={20} color="#333" />
            <Text style={styles.cardText}>
              eremosele street, Benin, edo, Nigeria, 300251
            </Text>
          </View>
        </TouchableOpacity>

        {/* Product details */}
        <View style={styles.productDetails}>
          <Text style={styles.bold}>Product details</Text>
          <Text style={styles.seller}>
            Sold by: Shenzhen Aisiyi Technology Co., Ltd.
          </Text>

          <View style={styles.line} />
          <View style={styles.productRow}>
            <Image
              source={require("../assets/icons/greensuit.png")}
              style={styles.productImage}
            />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text numberOfLines={2} style={styles.productDesc}>
                Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                diam nonumy eirmod tempor invidunt ut
              </Text>
              <Text style={styles.minOrder}>Min. order: 2 piece</Text>
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>50% OFF</Text>
              </View>
            </View>
          </View>

          {/* Variations */}
          <View style={styles.variationBox}>
            <Text style={styles.bold}>Blue</Text>
            <View style={styles.line} />
            <View style={styles.qtyRow}>
              <View>
                <Text style={styles.price}>₦13,000/Piece</Text>
                <Text style={styles.oldPrice}>₦27,000/Piece</Text>
              </View>
              <View>
                <View style={styles.counter}>
                  <TouchableOpacity
                    onPress={() => setBlueQty(Math.max(1, blueQty - 1))}
                  >
                    <Text style={styles.counterBtn}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.counterValue}>{blueQty}</Text>
                  <TouchableOpacity onPress={() => setBlueQty(blueQty + 1)}>
                    <Text style={styles.counterBtn}>+</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.availText}>2889 available</Text>
              </View>
            </View>
          </View>

          <View style={styles.variationBox}>
            <Text style={styles.bold}>Brown</Text>
            <View style={styles.line} />
            <View style={styles.qtyRow}>
              <View>
                <Text style={styles.price}>₦13,000/Piece</Text>
                <Text style={styles.oldPrice}>₦27,000/Piece</Text>
              </View>
              <View>
                <View style={styles.counter}>
                  <TouchableOpacity
                    onPress={() => setBlueQty(Math.max(1, blueQty - 1))}
                  >
                    <Text style={styles.counterBtn}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.counterValue}>{blueQty}</Text>
                  <TouchableOpacity onPress={() => setBlueQty(blueQty + 1)}>
                    <Text style={styles.counterBtn}>+</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.availText}>2889 available</Text>
              </View>
            </View>
          </View>

          <View style={styles.variationBox2}>
            <View style={styles.qtyRow}>
              <View>
                <Text style={styles.totalItem}>Total items(2)</Text>
              </View>
              <View>
                <View style={styles.itemRow}>
                  <Text style={styles.totalPrice}>₦19,990</Text>
                </View>
                <Text style={styles.saved}>₦12,000 saved</Text>
              </View>
            </View>
          </View>

          <View style={styles.line2} />

          <View style={styles.variationBox2}>
            <Text style={styles.bold}>Shipping Details</Text>
            <View style={styles.qtyRow}>
              <View>
                <Text style={styles.shipngMethodTxt}>Shipping method</Text>
                <Text style={styles.shipngMethodTxt}>Shipping time</Text>
                <Text style={styles.shipngMethodTxt}>Shipping fee</Text>
              </View>
              <View>
                <View style={styles.itemRow}>
                  <Text style={styles.shipngMethod}>HKUPS Saver (Premium)</Text>
                </View>
                <Text style={styles.shippingTxt}>Withing 7 day(s)</Text>
                <Text style={styles.shippingTxt}>₦6,000</Text>
              </View>
            </View>
          </View>

          <View style={styles.line2} />
          <View style={styles.variationBox2}>
            <View style={styles.qtyRow2}>
              <View style={{ width: "50%" }}>
                <Text style={styles.totalItem}>Note for the supplier</Text>
                <Text style={styles.totalItem}>(Optional)</Text>
              </View>
              <View>
                <TextInput
                  style={styles.searchInput}
                  placeholder="0/2000"
                  placeholderTextColor="#000"
                />
              </View>
            </View>
          </View>

          <View style={styles.line3} />
          <View style={styles.variationBox2}>
            <Text style={styles.bold}>Order summary</Text>
            <View style={styles.qtyRow}>
              <View>
                <Text style={styles.shipngMethodTxt}>Total items (2)</Text>
                <Text style={styles.shipngMethodTxt}>Shipping fee`</Text>
                <Text style={styles.shipngMethodTxt}>Total before tax</Text>
              </View>
              <View>
                <View style={styles.itemRow}>
                  <Text style={styles.shippingTxt}>₦24,000</Text>
                </View>
                <Text style={styles.shippingTxt}>₦6,000</Text>
                <Text style={styles.shippingTxt}>₦8,000</Text>
              </View>
            </View>
          </View>

          <View style={styles.line2} />
          <View style={styles.variationBox2}>
            <View style={styles.qtyRow}>
              <View>
                <Text style={styles.shipngMethodTxt}>Transaction fee ⓘ</Text>
              </View>
              <View>
                <Text style={styles.shipngMethodTxt}>To be determined</Text>
              </View>
            </View>
          </View>

          <View style={styles.line2} />
          <View style={styles.variationBox2}>
            <View style={styles.qtyRow}>
              <View>
                <Text style={styles.totalItem}>Total order</Text>
              </View>
              <View>
                <View style={styles.itemRow}>
                  <Text style={styles.totalPrice2}>₦19,990</Text>
                </View>
                <Text style={{ marginTop: 5 }}>+Transaction fee</Text>
                <Text style={styles.saved}>₦12,000 saved</Text>
              </View>
            </View>
          </View>
          <View style={{marginBottom: 30}} />
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.totalPrice}>₦19,990</Text>
          <Text style={styles.saved}>₦12,000 saved</Text>
        </View>
        <TouchableOpacity style={styles.cartBtn}>
          <Text style={styles.payText}>Add to cart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.payBtn}
          onPress={() => setShowPopup(true)}
        >
          <Text style={styles.payText}>Proceed to pay</Text>
        </TouchableOpacity>
      </View>
      <DiscountPopup
        visible={showPopup}
        onClose={() => setShowPopup(false)}
        onContinue={() => {
          setShowPopup(false);
          navigation.navigate("DiscountPopup");
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: GENERAL },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 12,
    justifyContent: "space-between",
    backgroundColor: "#E0F7FA",
  },
  headerTitle: { fontSize: 16, fontWeight: "600", color: "#000" },
  banner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 8,
    marginHorizontal: 15,
    marginTop: 10,
    borderRadius: 6,
  },
  bannerText: { fontSize: 12, marginLeft: 6, color: "#333", flex: 1 },
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginTop: 10,
    borderRadius: 8,
    padding: 12,
    position: "relative",
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    padding: 4,
  },
  cardText: { marginLeft: 8, fontSize: 13, color: "#333" },
  shipTxt: { fontWeight: "bold", flex: 1, fontSize: 15 },
  productDetails: {
    backgroundColor: "#fff",
    marginTop: 10,
    padding: 15,
    paddingBottom: 50,
  },
  bold: { fontWeight: "bold", fontSize: 16, marginBottom: 6, color: "#000" },
  seller: { fontSize: 12, color: "#444", marginBottom: 15 },
  line: {
    height: 1.5,
    backgroundColor: "#eee",
    width: "100%",
    marginBottom: 10,
  },
  line2: {
    height: 1.5,
    backgroundColor: "#eee",
    width: "100%",
    marginTop: 15,
  },
  line3: {
    height: 1.5,
    backgroundColor: PRIMARY_COLOR,
    width: "100%",
    marginTop: 15,
  },
  productRow: { flexDirection: "row" },
  productImage: { width: 90, height: 90, borderRadius: 6 },
  productDesc: { fontSize: 13, color: "#333", marginBottom: 4 },
  minOrder: { fontSize: 11, color: "#777", marginTop: 10, marginBottom: 4 },
  discountBadge: {
    marginTop: 4,
    backgroundColor: "#FF9800",
    alignSelf: "flex-start",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  discountText: { fontSize: 10, color: "#fff", fontWeight: "600" },
  variationBox: {
    backgroundColor: "#F7F7F7",
    padding: 12,
    marginTop: 10,
  },
  variationBox2: {
    marginTop: 20,
  },
  price: { fontSize: 14, fontWeight: "600", color: "#000" },
  totalItem: { fontSize: 18, color: "#000" },
  oldPrice: {
    fontSize: 12,
    color: "#888",
    textDecorationLine: "line-through",
  },
  cardArrow:{

  },
  qtyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  qtyRow2: {
    flexDirection: "row",
    marginTop: 6,
  },
  availText: { fontSize: 12, color: "#444", marginTop: 6 },
  counter: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#ddd",
    borderRadius: 5,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  textArea: {
    borderWidth: 1.5,
    borderColor: "#ddd",
    borderRadius: 5,
  },
  shipngMethodTxt: {
    color: "#444",
    fontSize: 15,
    padding: 2,
  },
  shipngMethod: {
    color: PRIMARY_COLOR,
    fontSize: 14,
    textDecorationLine: "underline",
    fontWeight: "600",
  },
  counterBtn: {
    fontSize: 18,
    width: 30,
    height: 30,
    textAlign: "center",
    textAlignVertical: "center",
    backgroundColor: "#eee",
  },
  counterValue: { fontSize: 14, marginHorizontal: 8 },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingBottom: 40,
  },
  totalPrice: { fontSize: 18, fontWeight: "bold", color: "#000" },
  totalPrice2: { fontSize: 18, fontWeight: "bold", color: "#000", textAlign: "right" },
  saved: { fontSize: 14, color: "orange", marginTop: 8 },
  shippingTxt: {
    fontSize: 14,
    marginTop: 8,
    textAlign: "right",
    color: "#000",
    fontWeight: "bold",
  },
  searchInput: {
    fontSize: 14,
    color: "#000000",
    paddingVertical: 8,
    paddingHorizontal: 70,
    borderWidth: 1.5,
    borderColor: "#ddd",
    borderRadius: 5,
    height: 100,
    width: 200
  },
  payBtn: {
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 6,
  },
  cartBtn: {
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 6,
  },
  payText: { color: "#fff", fontWeight: "600" },
});
export default PlaceOrder;