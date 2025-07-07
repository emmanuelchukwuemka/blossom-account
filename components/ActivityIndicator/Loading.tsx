import React from "react"
import {View,Platform,ActivityIndicator} from "react-native"

type LoadingProps = {
  size?: "small" | "large" | number;
  marginBottom?: number;
  marginTop?: number;
  color?: string;
};

export const Loading = ({
  size = "small",
  marginBottom = 100,
  marginTop = 10,
  color = "#F67F00",
}: LoadingProps) => {
  return (
    <View
      style={{
        marginBottom: Platform.OS === "ios" ? marginBottom : marginBottom,
        marginTop: Platform.OS === "ios" ? marginTop : marginTop,
      }}
    >
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};
