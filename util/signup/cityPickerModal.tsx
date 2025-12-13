import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  FlatList,
  StyleSheet,
} from "react-native";
import { useSelector } from "react-redux";

interface City {
  id: number;
  name: string;
}

interface Props {
  visible: boolean;
  onClose: () => void;
  onSelectCity: (city: City) => void;
}

import { CityService } from "services/cities/city"; // <-- UPDATED

const CityPickerModal = ({ visible, onClose, onSelectCity }: Props) => {
  const cityModalVisible = useSelector(
    (state: any) => state.appState.cityModalVisible
  );
  const stateID = useSelector((state: any) => state.appState.stateID);

  const [cities, setCities] = useState<City[]>([]);
  const [filtered, setFiltered] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch cities
  const fetchCities = async () => {
    try {
      setLoading(true);
      setError("");

      const respon = await CityService.getCityByStateId(stateID);

      const data = Array.isArray(respon) ? respon : [respon];

      const formatted: City[] = data.map((item: any) => ({
        id: item.id,
        name: item.name,
      }));

      setCities(formatted);
      setFiltered(formatted);
    } catch (err) {
      setError("Failed to load cities. Check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (stateID) fetchCities();
  }, [stateID]);

  const search = (text: string) => {
    if (!text.trim()) {
      setFiltered(cities);
      return;
    }
    const lower = text.toLowerCase();
    setFiltered(
      cities.filter((c) => c.name.toLowerCase().includes(lower))
    );
  };

  return (
    <Modal animationType="slide" visible={cityModalVisible} transparent>
      <TouchableOpacity onPress={onClose} style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Select City</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Search */}
          <TextInput
            placeholder="Search city..."
            placeholderTextColor="#888"
            style={styles.search}
            onChangeText={search}
          />

          {/* Loading */}
          {loading && (
            <View style={styles.center}>
              <ActivityIndicator size="large" color="#F67F00" />
              <Text>Loading cities...</Text>
            </View>
          )}

          {/* Error */}
          {error ? (
            <View style={styles.center}>
              <Text style={styles.error}>{error}</Text>
              <TouchableOpacity style={styles.retryBtn} onPress={fetchCities}>
                <Text style={styles.retryText}>Retry</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          {/* City List */}
          {!loading && !error && (
            <FlatList
              data={filtered}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.row}
                  onPress={() => {
                    onSelectCity(item);
                    onClose();
                  }}
                >
                  <Text style={styles.cityName}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
          )}
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default CityPickerModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    height: "70%",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 15,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  close: {
    fontSize: 22,
  },
  search: {
    padding: 12,
    backgroundColor: "#f1f1f1",
    borderRadius: 10,
    marginBottom: 10,
  },
  center: {
    alignItems: "center",
    marginTop: 20,
  },
  error: {
    color: "red",
    marginBottom: 10,
  },
  retryBtn: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: "#F67F00",
    borderRadius: 8,
  },
  retryText: {
    color: "#fff",
  },
  row: {
    paddingVertical: 12,
    borderBottomWidth: 0.4,
    borderColor: "#ddd",
  },
  cityName: {
    fontSize: 16,
  },
});
