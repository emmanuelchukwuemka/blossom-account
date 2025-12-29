import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import BackButton from "../../../components/handleGoBack";
import { NumberFormatter } from "../../../components/NumberFormerter";
import { useSelector } from "react-redux";
import API from "../../../constants/BackendAPI";
import { useRouter } from "expo-router";

interface ApiOrder {
  id: number;
  order_number: string;
  order_status: "pending" | "delivered" | "cancelled";
  pricing: {
    total_amount: number;
    currency: {
      symbol: string;
    };
  };
  created_at?: string;
}

interface OrderUI {
  id: string;
  orderNumber: string;
  date: string;
  amount: number;
  currencySymbol: string;
  status: "Delivered" | "Pending" | "Cancelled";
}

const OrderHistory: React.FC = () => {
  const [orders, setOrders] = useState<OrderUI[]>([]);
  const [orderdata, setOrderdata] = useState<ApiOrder[]>([]);
  const [loading, setLoading] = useState(false);

  const userCurrencySymbol = useSelector(
    (data: any) => data.appState.userCurrencySymbol
  );

  const router = useRouter();
  const userID = useSelector((data: any) => data.appState.userID);

  // --------------------
  // Fetch Orders
  // --------------------
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API.BASE_URL}/api/order/user/${userID}`, {
        headers: {
          Authorization: "Bearer YOUR_TOKEN",
        },
      });

      const result = await response.json();
      setOrderdata(result.data);
      console.log("Orderdata==>", orderdata);

      if (result.success) {
        const formattedOrders: OrderUI[] = result.data.map(
          (item: ApiOrder) => ({
            id: String(item.id),
            orderNumber: item.order_number,
            date: new Date().toDateString(), // replace with real date if provided
            amount: item.pricing.total_amount,
            currencySymbol:
              item.pricing.currency?.symbol || userCurrencySymbol,
            status:
              item.order_status === "delivered"
                ? "Delivered"
                : item.order_status === "cancelled"
                ? "Cancelled"
                : "Pending",
          })
        );

        setOrders(formattedOrders);
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // --------------------
  // Status Badge
  // --------------------
  const renderStatus = (status: OrderUI["status"]) => {
    const statusStyle = {
      Delivered: styles.delivered,
      Pending: styles.pending,
      Cancelled: styles.cancelled,
    };

    return (
      <View style={[styles.statusBadge, statusStyle[status]]}>
        <Text style={styles.statusText}>{status}</Text>
      </View>
    );
  };

  // --------------------
  // Render Item
  // --------------------
  const renderItem = ({ item }: { item: OrderUI }) => (
    <TouchableOpacity 
   onPress={() => {
        router.push({
          pathname: "/Account/OrderHistory/OrderDetails",
          params: {
            order: JSON.stringify(orderdata),
            orderId: item.id,
          },
        });
      }}
    style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.orderNumber}>{item.orderNumber}</Text>
        {renderStatus(item.status)}
      </View>

      <Text style={styles.date}>{item.date}</Text>

      <View style={styles.row}>
        <Text style={styles.amount}>
          {item.currencySymbol} {NumberFormatter(item.amount)}
        </Text>
        <MaterialCommunityIcons
          name="chevron-right"
          size={22}
          color="#9CA3AF"
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.headerTitle}>Order History</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#F67F00" />
      ) : orders.length === 0 ? (
        <Text style={styles.emptyText}>No orders found</Text>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
        />
      )}
    </SafeAreaView>
  );
};

export default OrderHistory;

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
    marginBottom: 14,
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
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  orderNumber: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  date: {
    fontSize: 12,
    color: "#6B7280",
    marginVertical: 6,
  },
  amount: {
    fontSize: 14,
    fontWeight: "600",
    color: "black",
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
  },

  delivered: { backgroundColor: "#DCFCE7" },
  pending: { backgroundColor: "#FEF3C7" },
  cancelled: { backgroundColor: "#FEE2E2" },

  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#6B7280",
  },
});
