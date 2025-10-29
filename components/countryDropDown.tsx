import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { CountryService } from "services/countries/countries";


type Country = {
  id: number;
  name: string;
};

export default function CountryDropdown({ onCountryChange }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<number | null>(null);
  const [items, setItems] = useState<{ label: string; value: number }[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch city data from backend
  const fetchCities = async () => {
    try {

      const data = await CountryService.getCountries();

      const formatted = data.map((country: Country) => ({
        label: country.name,
        value: country.id,
      }));

      setItems(formatted);
    } catch (error) {
      console.error("Error fetching countries:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCities();
  }, []);


  useEffect(() => {
    onCountryChange && onCountryChange(value);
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
        placeholder="Select a country"
        searchPlaceholder="Search country..."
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
