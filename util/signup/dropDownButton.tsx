import React from "react";
import { Pressable, Text, StyleSheet, View, useWindowDimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  label?: string;
  value?: string;
  onPress: () => void;
  disabled: boolean;
}

const InputButton: React.FC<Props> = ({ label = "Select", value, onPress, disabled }) => {
  const { width } = useWindowDimensions();

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.container,
        { opacity: disabled ? 0.3:1.5, width: width * 0.96 }
      ]}
    >
      <View style={styles.inner}>
        <View style={styles.textContainer}>
          {label && !value && <Text style={styles.placeholder}>{label}</Text>}
          {value && <Text style={styles.value}>{value}</Text>}
        </View>

        {/* Dropdown Icon */}
        <Ionicons name="chevron-down" size={20} color="#333" />
      </View>
    </Pressable>
  );
};

export default InputButton;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "white",
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#817c7c",
    marginTop: 10,
    alignSelf: "center",
  },

  inner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  textContainer: {
    flex: 1,
  },

  placeholder: {
    color: "#1e1d1d",
    fontSize: 16,
  },

  value: {
    color: "#000",
    fontSize: 16,
    fontWeight: "500",
  },
});
