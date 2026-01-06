import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Product } from "../../types/product.interface";

interface Props {
  products: Product[];
}

const RenderSearchProducts: React.FC<Props> = ({ products }) => {
  const renderItem = ({ item }: { item: Product }) => {
    const firstImage = Array.isArray(item.images) ? item.images[0]:(item.images as any)?.split(",")[0];
    return (
      <View style={styles.card}>
        <Image source={{ uri: firstImage }} style={styles.image} />

        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.desc} numberOfLines={2}>
            {item.description}
          </Text>
          <Text style={styles.price}>${item.price}</Text>

          <TouchableOpacity onPress={()=>{
            Alert.alert("Success","Your order has been placed")
          }} style={styles.button}>
            <Text style={{ color: "#fff", fontWeight: "600" }}>Order</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 10 }}
    />
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 14,
    overflow: "hidden",
  },
  image: {
    width: 100,
    height: 100,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 4,
  },
  desc: {
    fontSize: 12,
    color: "#555",
  },
  price: {
    fontWeight: "bold",
    marginTop: 4,
  },
  button: {
    backgroundColor: "#F67F00",
    paddingVertical: 6,
    borderRadius: 4,
    marginTop: 8,
    alignItems: "center",
  },
});

export default RenderSearchProducts;
