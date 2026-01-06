import { Colors } from "bloomzonlive/constants/Colors";
import React, { useState, useEffect, useRef } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Text,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

interface Props {
  placeholder?: string;
  fetchDetails?: boolean;
  onPress: (data: any, details: any) => void;
  query: {
    key: string;
    language?: string;
    components?: string;
  };
  styles?: any;
}

const CustomGooglePlacesAutocomplete: React.FC<Props> = ({
  placeholder = "Search",
  fetchDetails = false,
  onPress,
  query,
  styles: customStyles = {},
}) => {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const debounceTimer = useRef<NodeJS.Timeout | null |any>(null);

  const searchPlaces = async (text: string) => {
    if (!text.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);

    try {
      const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?key=${query.key}&input=${encodeURIComponent(
        text
      )}&language=${query.language || "en"}`;

      const res = await fetch(url);
      const json = await res.json();

      if (json.predictions) {
        setResults(json.predictions);
      }
    } catch (err) {
      console.error("Google Places Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPlaceDetails = async (placeId: string) => {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${query.key}&language=${query.language ||
      "en"}`;

    const res = await fetch(url);
    const json = await res.json();
    return json.result;
  };

  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    debounceTimer.current = setTimeout(() => {
      searchPlaces(input);
    }, 500);

    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [input]);

  const handleSelect = async (item: any) => {
    if (fetchDetails) {
      const details = await fetchPlaceDetails(item.place_id);
      onPress(item, details);
    } else {
      onPress(item, null);
    }

    setInput(item.description);
    setResults([]);
  };

  return (
    <View style={[styles.container, customStyles.container]}>
      {/* INPUT */}
      <TextInput
        placeholder={placeholder}
        value={input}
        onChangeText={setInput}
        placeholderTextColor={Colors.gray}
        style={[styles.input, customStyles.textInput]}
      />

      {/* LOADING */}
      {loading && (
        <ActivityIndicator size="small" style={{ marginTop: 6 }} />
      )}

      {/* RESULTS */}
      {results.length > 0 && (
        <FlatList
          keyboardShouldPersistTaps="handled"
          data={results}
          keyExtractor={(item) => item.place_id}
          style={[styles.list, customStyles.listView]}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.item, customStyles.row]}
              onPress={() => handleSelect(item)}
            >
              <Text style={[styles.itemText, customStyles.description]}>
                {item.description}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  list: {
    backgroundColor: "#fff",
    marginTop: 4,
    maxHeight: 250,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  itemText: {
    fontSize: 14,
    color: "#333",
  },
});

export default CustomGooglePlacesAutocomplete;
