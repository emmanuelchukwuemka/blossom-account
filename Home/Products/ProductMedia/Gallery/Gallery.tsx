import React from "react";
import { View, Image, FlatList, StyleSheet, TouchableOpacity, Text, Dimensions } from "react-native";

type ProductImage = {
  id: string;
  url: string;
};

type Props = {
  data: ProductImage[];
};

const { width } = Dimensions.get("window");

const ProductGallery: React.FC<Props> = ({ data }) => {

  
  const renderItem = ({ item }: { item: ProductImage }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.url }} style={styles.image} resizeMode="cover" />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 8 }}
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>See all product gallery</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProductGallery;

const styles = StyleSheet.create({
  container: {
       height: 300,
    backgroundColor: "#fff",
  },
  card: {
    width: width * 0.4,
    height: width * 0.6,
    borderRadius: 12,
    backgroundColor: "#f4f4f4",
    marginHorizontal: 8,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  button: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 25,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 16,
    alignSelf: "center",
    width: width * 0.7,
  },
  buttonText: {
    color: "#555",
    fontSize: 15,
    fontWeight: "500",
  },
});
