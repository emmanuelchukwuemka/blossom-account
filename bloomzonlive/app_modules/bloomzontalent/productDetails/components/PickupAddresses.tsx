import React, { useCallback, useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { blozomSearchState, setBottomSheet } from "../../../../redux/slices/blozomSearchSlice";
import useEndpointData from "../../../blozomSearch/Hooks/useEndpointData";
import { PickAddress } from "../../../app.interface";
import { blozomTalentState, setPickupAddress } from "../../../../redux/slices/bloomzonTalentSlice";
import { Feather } from "@expo/vector-icons";
import { height } from "../../../../glob/style";
import moment from "moment";
import { BR } from "../../../../utils/height";

const PickupAddresses = () => {
    
  const dispatch = useDispatch();
  const [filter, setFilter] = useState(""); // Search filter state
  const [filteredAddress, setFilteredAddress] = useState<PickAddress[]>([]);

  // Fetch data from the endpoint
  const { data, error, loading } = useEndpointData("/PickupAddress");
     const {PickupAddress}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)
  // Get selected pickup address from Redux
  const selectedAddress = useMemo(()=>PickupAddress,[PickupAddress]);

  // Filter addresses based on the search filter
  useEffect(() => {
    if (data) {
      const filtered = filter
        ? data.filter((address: PickAddress) =>
            address.name.toLowerCase().includes(filter.toLowerCase())
          )
        : data;
      setFilteredAddress(filtered);
    }
  }, [filter, data]);

  // Handle address selection
  const handleSelect = useCallback(
    (address: PickAddress) => {
      if (selectedAddress?.id === address.id) {
        // If already selected, unselect
        dispatch(setPickupAddress(null));
      } else {
        // Select the address
        dispatch(setPickupAddress(address));
        dispatch(setBottomSheet(false));
      }
    },
    [dispatch, selectedAddress]
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007BFF" />
        <Text>Loading addresses...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Failed to load addresses. Please try again later.</Text>
      </View>
    );
  }
// console.log({selectedAddress});
  return (
    <View style={styles.container}>
      {/* Search Filter Input */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search addresses"
        value={filter}
        onChangeText={setFilter}
      />
      {/* Address List */}
      <FlatList
      style={{maxHeight:height-(height/3)}}
        data={filteredAddress}
        scrollEnabled
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.addressItem,
              selectedAddress?.id === item.id ? styles.selectedAddress : null,
            ]}
            onPress={() => handleSelect(item)}
          >
            <View><Text style={styles.addressText}>{item.name}</Text>
            <Text style={styles.subText}>{item.fullAddress}</Text><BR height={2}/>
<Text style={[styles.subText,{fontSize:11}]}>{moment(item.date).format("YYYY-MM-DD")}   {moment(item.time, "HH:mm:ss").format("hh:mm A")}</Text>
</View>
            <Feather
              name={selectedAddress?.id === item.id ? "check-circle" : "circle"}
              size={20}
              color={selectedAddress?.id === item.id ? "green" : "gray"}
            />
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No addresses found.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  searchInput: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 16,
  },
  addressItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: 12,
    marginVertical: 4,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eaeaea",
  },
  selectedAddress: {
    backgroundColor: "#e0f7e0",
    borderColor: "green",
  },
  addressText: {
    fontSize: 16,
    fontWeight: "bold",
    flex: 1,
  },
  subText: {
    fontSize: 14,
    color: "#666",
    flex: 2,
  },
  emptyText: {
    textAlign: "center",
    color: "#666",
    fontSize: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "red",
    fontSize: 16,
    textAlign: "center",
  },
});

export default PickupAddresses;
