import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { CityService } from "services/cities/city";
import API from "constants/BackendAPI";
type City = {
  id: number;
  name: string;
};

export default function CityDropdown({ onCityChange }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<number | null>(null);
  const [items, setItems] = useState<{ label: string; value: number }[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch city data from backend
  const fetchCities = async () => {
    try {
      const response = await fetch(`${API.BASE_URL}/api/city/`);
      const data = await response.json();
      
      const formatted = data.data.map((city: City) => ({
        label: city.name,
        value: city.id,
      }));

      setItems(formatted);
    } catch (error) {
      console.error("Error fetching cities:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCities();
  }, []);


  useEffect(() => {
    onCityChange && onCityChange(value);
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
        placeholder="Select a city"
        searchPlaceholder="Search city..."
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
    flex: 1,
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
