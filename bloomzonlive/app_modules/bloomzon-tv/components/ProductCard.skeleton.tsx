import React from "react";
import { View, StyleSheet } from "react-native";
import Skeleton from "../../../utils/skeleton";

const ProductInfoCardSkeleton: React.FC = () => (
  <View style={styles.card}>
    {/* Image Skeleton */}
    <Skeleton width={60} height={60} style={styles.image} />

    {/* Details Skeleton */}
    <View style={styles.details}>
      {/* Title */}
      <Skeleton width="70%" height={16} style={styles.title} />

      {/* Description */}
      <Skeleton width="90%" height={13} style={styles.description} />
      <Skeleton width="60%" height={13} style={[styles.description, { marginTop: 4 }]} />

      {/* Price */}
      <Skeleton width={80} height={16} style={styles.price} />

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <Skeleton width={90} height={32} style={styles.primaryBtn} />
        <Skeleton width={90} height={32} style={styles.secondaryBtn} />
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#fff",
    marginVertical: 8,
  },
  image: { borderRadius: 4, marginRight: 10 },
  details: { flex: 1 },
  title: { borderRadius: 4, marginBottom: 6 },
  description: { borderRadius: 4 },
  price: { borderRadius: 4, marginVertical: 6 },
  buttonRow: { flexDirection: "row", marginTop: 6 },
  primaryBtn: { borderRadius: 4, marginRight: 8 },
  secondaryBtn: { borderRadius: 4 },
});

export default ProductInfoCardSkeleton;
