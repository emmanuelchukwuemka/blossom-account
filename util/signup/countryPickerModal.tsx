import React, { useEffect, useState } from "react";
import {Modal,View,Text,Image,TouchableOpacity,ActivityIndicator,TextInput,FlatList,StyleSheet} from "react-native";
import { useSelector } from "react-redux";
interface Country {
  id: number;
  name: string;
  flag: string;
  code: string;
}

interface Props {
  visible: boolean;
  onClose: () => void;
  onSelectCountry: (country: Country) => void;
}

import { CountryService } from "services/countries/countries";
const  CountryPickerModal = ({visible,onClose, onSelectCountry,}: Props)=> {
  const countryPickerModalVisible = useSelector((state:any) => state.appState.countryModalVisible);
  const [countries, setCountries] = useState<Country[]>([]);
  const [filtered, setFiltered] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  // Fetch countries once
  const fetchCountries = async () => {
    try {
      setLoading(true);
      setError("");

      const respon= await CountryService.getCountries();

      /*
      if (!res.ok) {
        throw new Error("Network request failed");
      }

      const data = await res.json();
      */


      const data = respon;
      const formatted: Country[] = data.map((item: any) => ({
        id:item.id,
        name: item.name,
        flag: item.flag ?? "",
        code: item.cca2 ?? "",
      }));

      setCountries(formatted);
      setFiltered(formatted);
    } catch (err) {
      setError("Failed to load countries. Check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (visible) fetchCountries();
  }, [visible]);

  const search = (text: string) => {
    if (!text.trim()) {
      setFiltered(countries);
      return;
    }
    const lower = text.toLowerCase();
    setFiltered(
      countries.filter((c) => c.name.toLowerCase().includes(lower))
    );
  };

  return (
    <Modal animationType="slide" visible={countryPickerModalVisible} transparent>
      <TouchableOpacity onPress={onClose} style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Select Country</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <TextInput
            placeholder="Search country..."
            placeholderTextColor="#888"
            style={styles.search}
            onChangeText={search}
          />

          {/* Loading */}
          {loading && (
            <View style={styles.center}>
              <ActivityIndicator size="large"  color="#F67F00"/>
              <Text>Loading countries...</Text>
            </View>
          )}

          {/* Error */}
          {error ? (
            <View style={styles.center}>
              <Text style={styles.error}>{error}</Text>
              <TouchableOpacity style={styles.retryBtn} onPress={fetchCountries}>
                <Text style={styles.retryText}>Retry</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          {/* List */}
          {!loading && !error && (
            <FlatList
              data={filtered}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.row}
                  onPress={() => {
                    onSelectCountry(item);
                    onClose();
                  }}
                >
                  <Image style={styles.flag} source={{ uri: item.flag }} />
                  <Text style={styles.countryName}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
          )}
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

export default CountryPickerModal;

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
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 0.4,
    borderColor: "#ddd",
  },
  flag: {
    fontSize: 22,
    marginRight: 10,
  },
  countryName: {
    fontSize: 16,
  },
});
