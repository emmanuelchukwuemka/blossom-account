import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import BackButton from "../../../components/handleGoBack";
import { NumberFormatter } from "../../../components/NumberFormerter";


interface PriceRowProps {
  label: string;
  value: string;
  bold?: boolean;
}

const PriceRow: React.FC<PriceRowProps> = ({ label, value, bold }) => (
  <View style={styles.priceRow}>
    <Text style={[styles.text, bold && styles.bold]}>{label}</Text>
    <Text style={[styles.text, bold && styles.bold]}>{value}</Text>
  </View>
);


const OrderDetailsScreen = () => {
  const params = useLocalSearchParams();

  const orderData = useMemo(() => {
    try {
      if (!params?.order) return null;
      return JSON.parse(params.order as string);
    } catch (e) {
      console.error("Invalid order param:", e);
      return null;
    }
  }, [params]);

  console.log("Order Data:", orderData[0].customer);

 
  const {
    order_number,
    order_status,
    payment_status,
    pricing,
    delivery,
    fulfillment,
    customer,
  } = orderData[0];

  // ✅ SAFE FALLBACKS
  const currency = orderData[0]?.pricing?.currency?.symbol || "$";
  console.log("Currency Symbol:", currency);
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.headerTitle}>Order Details</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Order Summary */}
        <View style={styles.card}>
          <Text style={styles.orderNumber}>{order_number}</Text>
          <Text style={styles.meta}>
            Order Status: <Text style={styles.bold}>{order_status}</Text>
          </Text>
          <Text style={styles.meta}>
            Payment Status: <Text style={styles.bold}>{payment_status}</Text>
          </Text>
        </View>

        {/* Customer */}
        {customer && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Customer</Text>
            <Text style={styles.text}>{customer.name}</Text>
            <Text style={styles.text}>{customer.email}</Text>
            <Text style={styles.text}>{customer.phone}</Text>
          </View>
        )}

        {/* Delivery */}
        {delivery?.address && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Delivery Address</Text>
            <Text style={styles.text}>{delivery.address.label}</Text>
            <Text style={styles.text}>{delivery.address.street}</Text>
            <Text style={styles.text}>
              {delivery.address.city} - {delivery.address.postal_code}
            </Text>
            <Text style={styles.meta}>
              Delivery Status:{" "}
              <Text style={styles.bold}>{delivery.status}</Text>
            </Text>
          </View>
        )}

        {/* Fulfillment */}
        {fulfillment && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Fulfillment</Text>
            <Text style={styles.text}>
              Provider: {fulfillment.provider?.name}
            </Text>
            <Text style={styles.text}>
              Method: {fulfillment.method}
            </Text>
          </View>
        )}

        {/* Payment Summary */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payment Summary</Text>

          <PriceRow
            label="Subtotal"
            value={`${currency} ${NumberFormatter(pricing.subtotal ?? 0)}`}
          />
          <PriceRow
            label="Tax"
            value={`${currency} ${NumberFormatter(pricing.tax_amount ?? 0)}`}
          />
          <PriceRow
            label="Shipping"
            value={`${currency} ${NumberFormatter(
              pricing.shipping_amount ?? 0
            )}`}
          />
          <PriceRow
            label="Discount"
            value={`- ${currency} ${NumberFormatter(
              pricing.discount_amount ?? 0
            )}`}
          />

          <View style={styles.divider} />

          <PriceRow
            label="Total"
            value={`${currency} ${NumberFormatter(
              pricing.total_amount ?? 0
            )}`}
            bold
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OrderDetailsScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 10,
    color: "#111827",
  },

  card: {
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
  },

  orderNumber: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
  },
  meta: {
    fontSize: 12,
    color: "#6B7280",
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  text: {
    fontSize: 13,
    color: "#374151",
    marginBottom: 2,
  },
  bold: {
    fontWeight: "700",
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 8,
  },
});
