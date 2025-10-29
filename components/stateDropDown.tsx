import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { StateService } from "services/state/state";

type State = {
  id: number;
  name: string;
};

export default function StateDropdown({ onStateChange }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<number | null>(null);
  const [items, setItems] = useState<{ label: string; value: number }[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch state data from backend
  const fetchStates = async () => {
    try {

      const data = await StateService.getStates();

      const formatted = data.map((state: State) => ({
        label: state.name,
        value: state.id,
      }));

      setItems(formatted);
    } catch (error) {
      console.error("Error fetching countries:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStates();
  }, []);


  useEffect(() => {
    onStateChange && onStateChange(value);
  }, [value]);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#ffcc00ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <DropDownPicker
        open={open}
        value={value}
        items={items}
        setOpen={setOpen}
        setValue={setValue}
        setItems={setItems}
        searchable={true}
        placeholder="Select a state"
        searchPlaceholder="Search state..."
        style={styles.dropdown}
        dropDownContainerStyle={styles.dropdownContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 1,
    zIndex: 1000, // important for dropdown visibility
    width: "100%",
  },
  loader: {
    justifyContent: "center",
    alignItems: "center",
  },
  dropdown: {
    borderColor: "#7f7a7aff",
    borderRadius: 8,
    borderWidth:2
    
  },
  dropdownContainer: {
    borderColor: "#ccc",
    width:"100%"

  },
});
