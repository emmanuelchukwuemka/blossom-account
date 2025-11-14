import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";

interface CustomFlatListProps<T> {
  data: T[];
  renderItem: ({ item, index }: { item: T; index: number }) => React.ReactNode;
  keyExtractor?: (item: T, index: number) => string;
  numColumns?: number;
  columnWrapperStyle?: object;
  contentContainerStyle?: object;
  scrollEnabled?: boolean;
}

export const CustomFlatList = <T,>({
  data,
  renderItem,
  keyExtractor = (_, index) => index.toString(),
  numColumns = 1,
  columnWrapperStyle,
  contentContainerStyle,
  scrollEnabled = true,
}: CustomFlatListProps<T>) => {
  // Split data into rows based on numColumns
  const rows = [];
  for (let i = 0; i < data.length; i += numColumns) {
    rows.push(data.slice(i, i + numColumns));
  }

  return (
    <ScrollView 
      scrollEnabled={scrollEnabled} 
      contentContainerStyle={[styles.container, contentContainerStyle]}
    >
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={[styles.row, columnWrapperStyle]}>
          {row.map((item, index) => (
            <View key={keyExtractor(item, index)} style={styles.item}>
              {renderItem({ item, index })}
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    flex:1
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  item: {
    flex: 1, // Makes sure each item stretches evenly
    marginHorizontal: 5,
  },
});

