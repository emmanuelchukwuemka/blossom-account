import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { Image } from "expo-image";
import { useSelector } from "react-redux";
import {
  selectCartItemByVariant,
  selectCartItemQuantity,
  selectCartItems,
} from "../../../util/selectors/cart";
import {
  checkOptionAvailability,
  getCartItemsByOptionValue,
  getTotalQuantityByOptionValue,
} from "../../../util/helper/Helper";
import { deepMediaExtractor } from "util/helper/imgaeExtractor/deepMediaExtractor";
import Colors from "constants/Colors";

const ColorComponent = ({
  item,
  product,
  option,
  setSelections,
  selections,
  selectedVariant,
}) => {
  //const product = useSelector(selectProduct);
  const instantCart = useSelector(selectCartItems("instantCart"));

  const cartItemsWithThisColor = getCartItemsByOptionValue(
    instantCart,
    product?.id,
    option.type,
    item.value,
  );

  const totalQuantityForColor = getTotalQuantityByOptionValue(
    instantCart,
    product?.id,
    option.type,
    item.value,
  );

  const { images } = deepMediaExtractor(item?.medias);
  const isSelected = selections?.[option.type] === item.value;
  const isInCart = cartItemsWithThisColor.length > 0;

  const isAvailable = (optionValue) => {
    // Create test selections: current selections + this value
    const testSelections = {
      ...selections,
      [option.type]: optionValue,
    };

    // Check if ANY variant matches ALL test selections
    return product.variants.some((variant) => {
      // Compare each key in testSelections
      for (let key in testSelections) {
        if (variant.options[key] !== testSelections[key]) {
          return false; // Doesn't match
        }
      }
      return true; // All match
    });
  };

  const availability = checkOptionAvailability(
    product,
    selections,
    option.type,
    item.value,
  );

  const handlePress = () => {
    // if (!availability.available) return;
    // if (availability.outOfStock) {
    //   Alert.alert("Out of Stock", `${item.value} is out of stock`);
    //   return;
    // }

    setSelections((prev) => ({
      ...prev,
      [option.type]: item.value,
    }));
    //console.log("item=>", JSON.stringify(item, null, 2));
  };

  return (
    <Pressable
      onPress={handlePress}
      style={[
        styles.container,
        isSelected && styles.selected,
        // (!availability.available || availability.outOfStock) &&
        //   styles.optionDisabled,
      ]}
    >
      {images.length > 0 ? (
        images[0] ? (
          <Image
            source={{ uri: images[0] }}
            style={{ width: 60, height: 60 }}
            contentFit={"contain"}
          />
        ) : (
          <View
            style={{
              width: "100%",
              height: 30,
              backgroundColor: item?.value,
              borderRadius: 2,
              borderWidth: 1,
              borderColor: "#00000033",
            }}
          />
        )
      ) : (
        <View
          style={{
            width: "100%",
            height: 30,
            backgroundColor: item?.value,
            borderRadius: 2,
            borderWidth: 1,
            borderColor: isAvailable(item.value) ? "#00000033" : "red",
          }}
        />
      )}
      <Text style={[styles.valueText]}>{item?.value}</Text>
    </Pressable>
  );
};

export default ColorComponent;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 5,
    //paddingVertical: 3,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  valueText: {
    borderColor: "black",
    color: "black",
    fontSize: 11,
    padding: 3,
  },
  selected: {
    borderColor: Colors.appColor,
    borderWidth: 2,
  },
  stockText: {
    fontSize: 10,
  },
  unavailable: {
    opacity: 0.3,
    backgroundColor: "#f5f5f5",
  },
  outOfStock: {
    borderColor: "#ff4444",
    backgroundColor: "#fff5f5",
  },
  optionDisabled: {
    opacity: 0.4,
  },
});
