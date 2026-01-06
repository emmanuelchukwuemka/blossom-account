import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  onSelect: (reason: string) => void;
}

const REASONS = [
  "Inappropriate",
  "Harassment",
  "Violence",
  "Self-Harm",
  "Hate Speech",
  "Spam or Scam",
  "Copyright",
  "Other",
];

const ReportReasonSheet: React.FC<Props> = ({ onSelect }) => {
  
  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        If you think this content is not right and should be deleted, please tell
        us why below.
      </Text>

      {REASONS.map((reason) => (
        <TouchableOpacity
          key={reason}
          style={styles.reasonRow}
          onPress={() => onSelect(reason)}
        >
          <Text style={styles.reasonText}>{reason}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  header: {
    marginBottom: 20,
    fontSize: 14,
    fontWeight: "500",
    color: "#444",
  },
  reasonRow: {
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e0e0e0",
  },
  reasonText: {
    fontSize: 15,
    color: "#222",
  },
});

export default ReportReasonSheet;
