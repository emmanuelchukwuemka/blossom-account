import React from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Platform,
  Dimensions,
  Text
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import ProductCard from "../../../Home/Products/ProductCard";
import { Loading } from "../../../components/ActivityIndicator/Loading";

const windowWidth = Dimensions.get("window").width;

const EmptyState = () => (
  <View style={styles.emptyContainer}>
    <Ionicons
      name="search-outline"
      size={70}
      color="#cfcfcf"
    />
    <Text style={styles.emptyTitle}>No products found</Text>
    <Text style={styles.emptySubtitle}>
      We couldn’t find any items to show here.
    </Text>
  </View>
);

const List = ({ data = [] }) => {
  console.log("List data==>",data);
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={({ item }) => <ProductCard data={item} />}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        ListFooterComponent={data.length ? Loading : null}
        ListEmptyComponent={<EmptyState />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default List;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    width: windowWidth * 1.01,
    backgroundColor: "white",
    paddingTop: 10,
    marginTop: -9
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 80,
    paddingHorizontal: 20
  },

  emptyTitle: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: "600",
    color: "#444"
  },

  emptySubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#888",
    textAlign: "center"
  }
});
