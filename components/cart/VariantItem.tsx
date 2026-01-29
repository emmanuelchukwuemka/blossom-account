import { StyleSheet, Text, View } from "react-native";
import React from "react";
import ColorComponent from "./defaultLayout/ColorComponent";
import DefaultComponent from "./defaultLayout/DefaultComponent";
import tailwind from "twrnc";

const VariantItem = ({
  product,
  option,
  selections,
  setSelections,
  selectedVariant,
}) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.attrName, tailwind`capitalize`]}>
        {option?.display_name}: {selections?.[option.type]}
      </Text>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        {option?.values?.map((item: any) => {
          return (
            <View key={item.value} style={styles.itemContainer}>
              {option?.type?.toLowerCase() === "color" ? (
                <ColorComponent
                  item={item}
                  product={product}
                  option={option}
                  setSelections={setSelections}
                  selections={selections}
                  selectedVariant={selectedVariant}
                />
              ) : (
                <DefaultComponent
                  item={item}
                  product={product}
                  option={option}
                  setSelections={setSelections}
                  selections={selections}
                  selectedVariant={selectedVariant}
                />
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default VariantItem;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
  },
  attrName: {
    color: "black",
    fontSize: 14,
    //fontWeight: "bold",
    marginBottom: 6,
  },
  itemContainer: {
    backgroundColor: "#f9f9f9",
  },
});
