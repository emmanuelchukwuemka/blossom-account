import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Checkbox from "expo-checkbox";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
type Props = {
  count: number;
  allSelected: boolean;
  onSelectAll: (value: boolean) => void;
};

const CartHeader = ({ count, allSelected, onSelectAll }: Props) => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Cart ({count})</Text>

      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => onSelectAll(!allSelected)}
          style={styles.checkboxRow}
        >
          <MaterialIcons
            name={allSelected ? "check-circle" : "radio-button-unchecked"}
            size={26}
            color="#F67F00"
            //style={{ marginLeft: 5 }}
          />
          <Text style={styles.label}>Select all</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CartHeader;
const styles = StyleSheet.create({
  header: {
    backgroundColor: "#B2EBE0",
    paddingVertical: 16,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",

    //marginTop: 40,
  },
  row: {
    marginTop: 12,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 3,
  },
  label: {
    marginLeft: 8,
    fontSize: 16,
  },
});
