import React, { useEffect, useState } from "react";
import {Modal,View,Text,Image,TouchableOpacity,ActivityIndicator,TextInput,FlatList,StyleSheet} from "react-native";
import { useSelector } from "react-redux";
interface State {
  id: number;
  name: string;
}

interface Props {
  visible: boolean;
  onClose: () => void;
  onSelectState: (state: State) => void;
}


import { StateService } from "services/state/state";


const  StatePickerModal = ({visible,onClose, onSelectState,}: Props)=> {
  const stateModalVisible = useSelector((state:any) => state.appState.stateModalVisible);
  const countryID = useSelector((state:any) => state.appState.countryID);
  const [states, setStates] = useState<State[]>([]);
  const [filtered, setFiltered] = useState<State[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch countries once
  const fetchStates = async () => {
    try {
      setLoading(true);
      setError("");

      const respon= await StateService.getStateByCountryId(countryID);

      const data = Array.isArray(respon) ? respon : [respon];
      const formatted: State[] = data.map((item: any) => ({
        id:item.id,
        name: item.name,
      }));

      setStates(formatted);
      setFiltered(formatted);
    } catch (err) {
      setError("Failed to load countries. Check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
     fetchStates();
  }, [countryID]);

  const search = (text: string) => {
    if (!text.trim()) {
      setFiltered(states);
      return;
    }
    const lower = text.toLowerCase();
    setFiltered(
      states.filter((c) => c.name.toLowerCase().includes(lower))
    );
  };

  return (
    <Modal animationType="slide" visible={stateModalVisible} transparent>
      <TouchableOpacity onPress={onClose} style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Select State</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <TextInput
            placeholder="Search state..."
            placeholderTextColor="#888"
            style={styles.search}
            onChangeText={search}
          />

          {/* Loading */}
          {loading && (
            <View style={styles.center}>
              <ActivityIndicator size="large"  color="#F67F00"/>
              <Text>Loading states...</Text>
            </View>
          )}

          {/* Error */}
          {error ? (
            <View style={styles.center}>
              <Text style={styles.error}>{error}</Text>
              <TouchableOpacity style={styles.retryBtn} onPress={fetchStates}>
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
                    onSelectState(item);
                    onClose();
                  }}
                >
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

export default StatePickerModal;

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
