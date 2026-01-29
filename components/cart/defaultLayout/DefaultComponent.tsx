import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import Colors from "constants/Colors";
import { checkOptionAvailability } from "util/helper/Helper";

const DefaultComponent = ({
  item,
  product,
  option,
  setSelections,
  selections,
  selectedVariant,
}) => {
  //const isSelected = selections?.id === item?.id;
  const isSelected = selections?.[option.type] === item.value;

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
      ...prev, // Keep existing selections
      [option.type]: item.value, // Add/update this option
    }));

    //console.log("selections=>", JSON.stringify(selections, null, 2));
  };

  return (
    <Pressable
      onPress={handlePress}
      style={[
        styles.container,
        isSelected && styles.selected,
        // !availability.available &&
        //   availability.outOfStock &&
        //   styles.optionDisabled,
      ]}
    >
      <Text
        style={[
          styles.valueText,
          // (!availability.available || availability.outOfStock) &&
          //   styles.optionTextDisabled,
        ]}
      >
        {item?.value}
      </Text>
    </Pressable>
  );
};

export default DefaultComponent;

const styles = StyleSheet.create({
  container: {
    padding: 8,
    //borderWidth: 1,
    //borderColor: "#ccc",
    borderRadius: 2,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 100,
    backgroundColor: "#edf2f4",
  },
  valueText: {
    borderColor: "black",
    color: "black",
    fontSize: 16,
  },
  selected: {
    borderColor: Colors.appColor,
    borderWidth: 1,
    backgroundColor: "#f9dbbd49",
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
  optionTextDisabled: {
    color: "#999",
  },
});
