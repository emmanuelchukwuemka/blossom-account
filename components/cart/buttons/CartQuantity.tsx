// components/CartQuantity.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
  selectedVariant: any;
  min?: number;
  max?: number;
  size?: "small" | "medium" | "large";
}

export const CartQuantity: React.FC<Props> = ({
  quantity,
  onDecrement,
  onIncrement,
  selectedVariant,
  min = 1,
  max = 100,
  size = "medium",
}) => {
  const canDecrement =
    !selectedVariant?.id || selectedVariant?.stock < 1
      ? false
      : quantity >= min;
  const canIncrement =
    !selectedVariant?.id || selectedVariant?.stock < 1 ? false : quantity < max;

  //  const canDecrement =
  //    !selectedVariant?.id || selectedVariant?.stock < 1
  //      ? false
  //      : quantity > min;
  //  const canIncrement =
  //    selectedVariant?.id || selectedVariant?.stock < 1 ? false : quantity < max;

  const getSizeStyles = () => {
    switch (size) {
      case "small":
        return { btn: 28, text: 14, value: 16 };
      case "large":
        return { btn: 44, text: 18, value: 20 };
      default: // medium
        return { btn: 36, text: 16, value: 18 };
    }
  };

  const sizes = getSizeStyles();

  return (
    <View style={styles.container}>
      {/* Decrement Button (-) */}
      <TouchableOpacity
        style={[
          styles.button,
          styles.leftButton,
          { width: sizes.btn, height: sizes.btn },
          !canDecrement && styles.buttonDisabled,
        ]}
        onPress={onDecrement}
        disabled={!canDecrement}
      >
        <Text style={[styles.buttonText, { fontSize: sizes.text }]}>-</Text>
      </TouchableOpacity>

      {/* Quantity Value */}
      <View style={[styles.quantityBox, { height: sizes.btn }]}>
        <Text
          style={[
            styles.quantityText,
            { fontSize: sizes.value },
            !canDecrement && !canIncrement && { color: "#999" },
          ]}
        >
          {quantity}
        </Text>
      </View>

      {/* Increment Button (+) */}
      <TouchableOpacity
        style={[
          styles.button,
          styles.rightButton,
          { width: sizes.btn, height: sizes.btn },
          !canIncrement && styles.buttonDisabled,
        ]}
        onPress={onIncrement}
        disabled={!canIncrement}
      >
        <Text style={[styles.buttonText, { fontSize: sizes.text }]}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    //borderRadius: 8,
    overflow: "hidden",
    //borderWidth: 1,
    //borderColor: "#ddd",
  },
  button: {
    backgroundColor: "#dee2e6",
    justifyContent: "center",
    alignItems: "center",
  },
  leftButton: {
    borderRightWidth: 1,
    borderRightColor: "#ddd",
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
  },
  rightButton: {
    borderLeftWidth: 1,
    borderLeftColor: "#ddddddff",
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
  },
  buttonDisabled: {
    backgroundColor: "#f0f0f0",
    opacity: 0.5,
  },
  buttonText: {
    color: "#333",
    fontWeight: "600",
  },
  quantityBox: {
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    minWidth: 40,
    paddingHorizontal: 8,
  },
  quantityText: {
    color: "#333",
    fontWeight: "600",
  },
});
