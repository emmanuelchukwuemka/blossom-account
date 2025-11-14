import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Image,
  FlatList,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Product } from "../../types/product.interface";



interface Props {
  open: boolean;
  onClose: () => void;
  updateItem: (selected: Product[]) => void;
  products: Product[];
}

const BottomSheetProducts: React.FC<Props> = ({
  open,
  onClose,
  updateItem,
  products,
}) => {
  const [selected, setSelected] = useState<{ [key: string]: boolean }>({});
  useEffect(() => {
    if (open) {
      // Reset selection on open
      const initial: { [key: string]: boolean } = {};
      products.forEach((p) => (initial[p.id] = true));
      setSelected(initial);
    }
  }, [open, products]);
  const toggleSelect = (id: string | number) => {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSave = () => {
    const checkedProducts = products.filter((p) => selected[p.id]);
    updateItem(checkedProducts);
    onClose();
  };

  const formatToDollars = (num: number) =>
    `$${num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          {/* Header */}
          <View style={styles.sheetHeader}>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>Select Products</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close-outline" size={26} />
            </TouchableOpacity>
          </View>

          {/* Products List */}
          <FlatList
            data={products}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => {
              const isChecked = selected[item.id];
              console.log({isChecked});
              return (
                <TouchableOpacity
                  style={[
                    styles.productContainer,
                    isChecked && { backgroundColor: "#f9f9f9" },
                  ]}
                  onPress={() => toggleSelect(item.id)}
                  activeOpacity={0.8}
                >
                  <Image
                    source={{ uri: (item.images as any)?.split(",")?.[0] || "" }}
                    style={styles.productImage}
                  />
                  <View style={styles.productInfo}>
                    <Text style={styles.productTitle}>{item.title}</Text>
                    <Text style={styles.productPrice}>
                      {formatToDollars(Number(item.price || 0))}
                    </Text>
                    <Text style={styles.productSKU}>
                      SKU:{" "}
                      <Text style={{ color: "#777", fontWeight: "400" }}>
                        {item.style || "N/A"}
                      </Text>
                    </Text>
                    <Text style={styles.productStatus}>
                      Status:{" "}
                      <Text style={{ color: "#777", fontWeight: "400" }}>
                        Active
                      </Text>
                    </Text>
                  </View>

                  {/* Checkbox */}
                  <Ionicons
                    name={isChecked ? "checkbox-outline" : "square-outline"}
                    size={24}
                    color={isChecked ? "#f90" : "#777"}
                  />
                </TouchableOpacity>
              );
            }}
          />

          {/* Save button */}
          <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Save Selection</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default BottomSheetProducts;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  sheet: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "80%",
  },
  sheetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  productContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#eee",
    paddingVertical: 10,
    gap: 10,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 6,
    backgroundColor: "#f2f2f2",
  },
  productInfo: {
    flex: 1,
    justifyContent: "center",
  },
  productTitle: { fontSize: 14, fontWeight: "bold" },
  productPrice: { fontSize: 13, color: "#333" },
  productSKU: { fontSize: 12, color: "#555" },
  productStatus: { fontSize: 12, color: "#555" },
  button: {
    backgroundColor: "#f90",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
