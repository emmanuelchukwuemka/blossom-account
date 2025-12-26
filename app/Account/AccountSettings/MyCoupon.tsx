import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import BackButton from "../../../components/handleGoBack";
import { NumberFormatter } from "../../../components/NumberFormerter";
import { convertFromUSD } from "../../../components/CurrencyConverter";
import { useSelector } from "react-redux";

interface Coupon {
  id: string;
  title: string;
  code: string;
  description: string;
  discount: string;
  expiry: string;
}



const MyCoupons: React.FC = () => {
    let userCurrency = useSelector((data: any) => data.appState.userCurrency);
    let userCurrencySymbol = useSelector(
      (data: any) => data.appState.userCurrencySymbol
    );
  
    const coupons: Coupon[] = [
  {
    id: "1",
    title: "Welcome Bonus",
    code: "BLOOM10",
    description: "Get 10% off on your first order",
    discount: "10% OFF",
    expiry: "Expires: 30 Sept 2025",
  },
  {
    id: "2",
    title: "Free Delivery",
    code: "FREEDEL",
    description: `Enjoy free delivery on orders above     ${userCurrencySymbol} ${NumberFormatter(convertFromUSD(10,userCurrency))}`,
    discount: "FREE DELIVERY",
    expiry: "Expires: 15 Oct 2025",
  },
];
  const handleCopy = (code: string) => {
    // Clipboard logic can be added here
    console.log("Copied:", code);
  };

  const renderItem = ({ item }: { item: Coupon }) => (
    <View style={styles.card}>
      {/* Left */}
      <View style={styles.left}>
        <MaterialCommunityIcons
          name="ticket-percent"
          size={30}
          color="#16A34A"
        />
      </View>

      {/* Middle */}
      <View style={styles.middle}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.codeRow}>
          <Text style={styles.code}>{item.code}</Text>
          <TouchableOpacity
            style={styles.copyBtn}
            onPress={() => handleCopy(item.code)}
          >
            <MaterialCommunityIcons
              name="content-copy"
              size={16}
              color="#16A34A"
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.expiry}>{item.expiry}</Text>
      </View>

      {/* Right */}
      <View style={styles.right}>
        <Text style={styles.discount}>{item.discount}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.headerTitle}>My Coupons</Text>
      </View>

      <FlatList
        data={coupons}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </SafeAreaView>
  );
};

export default MyCoupons;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 10,
    color: "#111827",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    padding: 14,
    marginTop: 14,
  },
  left: {
    justifyContent: "center",
    marginRight: 12,
  },
  middle: {
    flex: 1,
  },
  right: {
    justifyContent: "center",
    alignItems: "flex-end",
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  description: {
    fontSize: 12,
    color: "#6B7280",
    marginVertical: 4,
  },
  codeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  code: {
    fontSize: 13,
    fontWeight: "600",
    color: "#16A34A",
    backgroundColor: "#ECFDF5",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  copyBtn: {
    marginLeft: 8,
  },
  expiry: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 6,
  },
  discount: {
    fontSize: 13,
    fontWeight: "700",
    color: "#16A34A",
  },
});
