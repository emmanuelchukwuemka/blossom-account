import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

const ProductDescription = ({ product }) => {
  const [showMore, setShowMore] = useState(false);

  const description = product.description || "No description available.";

  const shortText = description.slice(0, 120) + "...";

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Product Description</Text>

      <Text style={styles.description}>
        {showMore ? description : shortText}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setShowMore(!showMore)}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          {showMore ? "Show less" : "Show more"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ProductDescription;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#222",
    marginBottom: 20,
  },
  button: {
    borderWidth: 1.5,
    borderColor: "#F28C28",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#F28C28",
    fontSize: 18,
    fontWeight: "600",
  },
});
