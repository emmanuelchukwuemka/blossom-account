import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRouter } from "expo-router";
interface LoginItem {
  id: string;
  name: string;
  icon: any;
  lastLogin: string;
}

import BackButton from "components/handleGoBack";
const loginData: LoginItem[] = [
  {
    id: "1",
    name: "Bloomzon Seller App",
    icon: require("../../../assets/bloomzonlogo.png"),
    lastLogin: "Today, 10:45 AM",
  },
  {
    id: "2",
    name: "Bloomzon Food",
    icon: require("../../../assets/bloomzonlogo.png"),
    lastLogin: "Yesterday, 6:12 PM",
  },
  {
    id: "3",
    name: "Bloomzon Web",
    icon: require("../../../assets/bloomzonlogo.png"),
    lastLogin: "3 days ago",
  },
];

const LoginsWithBloomzon: React.FC = () => {


  const router = useRouter();
      const navigation = useNavigation();
      
          const handleGoBack = () => {
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          router.push("/home"); // fallback route or default page
        }
      };

  const revokeAccess = (appName: string) => {
    // hook API here
    console.log(`Access revoked for ${appName}`);
  };

  const renderItem = ({ item }: { item: LoginItem }) => (
    <View style={styles.card}>
      <View style={styles.left}>
        <Image source={item.icon} style={styles.icon} />
        <View>
          <Text style={styles.appName}>{item.name}</Text>
          <Text style={styles.lastLogin}>Last used: {item.lastLogin}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.revokeBtn}
        onPress={() => revokeAccess(item.name)}
      >
        <Ionicons name="log-out-outline" size={20} color="#EF4444" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <BackButton />
      <Text style={styles.title}>Logins with Bloomzon</Text>
      <Text style={styles.subtitle}>
        These apps and websites are currently logged in using your Bloomzon
        account.
      </Text>

      <FlatList
        data={loginData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default LoginsWithBloomzon;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 20,
    color: "#111827",
    paddingLeft: 5,
  },
  subtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginVertical: 10,
    lineHeight: 18,
        paddingLeft: 5,
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    marginTop: 12,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 12,
  },
  appName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  lastLogin: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  revokeBtn: {
    padding: 8,
  },
});
