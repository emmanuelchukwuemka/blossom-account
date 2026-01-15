import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";

interface VStackProps {
  children: React.ReactNode;
  space?: number;              // spacing between children
  alignItems?: ViewStyle["alignItems"];
  style?: ViewStyle;
  width?: number;
}

const VStack: React.FC<VStackProps> = ({
  children,
  space = 0,
  alignItems = "flex-start",
  style,
  width,
}) => {
  return (
    <View style={[styles.container, { alignItems, width }, style]}>
      {React.Children.map(children, (child, index) => (
        <View style={{ marginBottom: index === React.Children.count(children) - 1 ? 0 : space }}>
          {child}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
  },
});

export default VStack;
