import React from "react";
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Product } from "../../../types/product.interface";
import { BR } from "../../../../utils/height";


interface Props {
  products: Product[];
  onPressProduct?: (product: Product) => void;
}

const ProductCarousel: React.FC<Props> = ({ products, onPressProduct }) => {
  const renderItem = ({ item }: { item: Product }) => (<View>
  <BR height={10}/>

    <TouchableOpacity
      style={styles.card}
      onPress={() => onPressProduct?.(item)}
      activeOpacity={0.8}
    >
      {/* Product image */}
      <Image
        source={{ uri: (item?.images as any)?.split(",")[0] }}
        style={styles.image}
        resizeMode="contain"
      />
<View style={{width:"60%"}}>

      {/* Discount Badge */}
      {item.percentageOff && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.percentageOff}% off</Text>
        </View>
      )}

      {/* Product info */}
      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>

      <View style={styles.priceRow}>
        <Text style={styles.price}>${item.price}</Text>
        {item.slashPrice && (
          <Text style={styles.slashPrice}>${item.slashPrice}</Text>
        )}
      </View>
</View>

    </TouchableOpacity>
  <BR height={10}/>

    </View>
  );

  return (
    <View >
    <FlatList
      horizontal
      data={products}
      keyExtractor={(item) => item?.id?.toString()}
      renderItem={renderItem}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 10 }}
    />
    </View>
  );
};

export default ProductCarousel;
const styles = StyleSheet.create({
  card: {
    width: 250, // card width
    backgroundColor: "#fff",
    marginRight: 12,
    borderRadius: 8,
    padding: 8,
    elevation: 2,
    flexDirection: "row", // row layout
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  image: {
    width: 80, // fixed width
    height: 80,
    borderRadius: 6,
  },
  badge: {
    backgroundColor: "#00cfcf",
    paddingHorizontal: 6,
    paddingVertical: 2,
    alignSelf: "flex-start",
    borderRadius: 4,
    marginBottom: 4,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 6,
    flexShrink: 1, // wrap text nicely
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  price: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#111",
  },
  slashPrice: {
    fontSize: 12,
    color: "gray",
    textDecorationLine: "line-through",
  },
});
