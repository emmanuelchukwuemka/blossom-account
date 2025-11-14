import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Option {
  label: string;
  icon: string;
}

const OPTIONS: Option[] = [
  { label: "Not interested", icon: "eye-off-outline" },
  { label: "Report", icon: "flag-outline" },
  { label: "Block this creator", icon: "ban-outline" },
  // { label: "Captions - Off", icon: "closed-captioning-outline" },
];

interface Props {
  onSelect: (label: string) => void;
}

const BottomOptionsSheet: React.FC<Props> = ({ onSelect }) => {
  return (
    <View style={styles.container}>
      {OPTIONS.map((opt) => (
        <TouchableOpacity
          key={opt.label}
          style={styles.row}
          onPress={() => onSelect(opt.label)}
        >
          <Ionicons name={opt.icon as any} size={20} color="#000" />
          <Text style={styles.label}>{opt.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
  },
  label: {
    marginLeft: 12,
    fontSize: 15,
    color: "#222",
  },
});

export default BottomOptionsSheet;
