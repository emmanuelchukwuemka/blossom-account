// Screens/ChangeAddress.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import CustomHeader from "../components/CustomHeader";

const addresses = [
  {
    id: 1,
    name: "IOU plc (Bloomzon.com)",
    phone: "7016667082",
    address:
      "Joseph street, Off osho street, Opebi, Lagos State., no7, other, Lagos state, Nigeria, 100281",
  },
  {
    id: 2,
    name: "onome Sonia akpoghori",
    phone: "39110939342",
    address:
      "Joseph street, Off osho street, Opebi, Lagos State., no7, other, Lagos state, Nigeria, 100281",
  },
  {
    id: 3,
    name: "ireti oluyemi uanzekin",
    phone: "4208320840",
    address:
      "Joseph street, Off osho street, Opebi, Lagos State., no7, other, Lagos state, Nigeria, 100281",
    selected: true,
  },
  {
    id: 4,
    name: "Imobighe uanzekin",
    phone: "320328017",
    address:
      "Joseph street, Off osho street, Opebi, Lagos State., no7, other, Lagos state, Nigeria, 100281",
    tag: "Residential",
  },
  {
    id: 5,
    name: "IOU PLC",
    phone: "80647283",
    address:
      "Joseph street, Off osho street, Opebi, Lagos State., no7, other, Lagos state, Nigeria, 100281",
    tag: "Default",
  },
];

const ChangeAddress = ({ navigation }:any) => {
  const [selectedId, setSelectedId] = useState(3);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <CustomHeader title="Change Shipping Address" />

      {/* Address List */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {addresses.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => setSelectedId(item.id)}
          >
            <View style={styles.row}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.phone}>{item.phone}</Text>
            </View>
            <Text style={styles.address}>{item.address}</Text>

            <View style={styles.bottomRow}>
              {item.tag && (
                <View
                  style={[
                    styles.tag,
                    {
                      backgroundColor:
                        item.tag === "Residential" ? "#DFF8F0" : "#FFF2E5",
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: item.tag === "Residential" ? "#1BB273" : "#FF8A00",
                      fontSize: 12,
                    }}
                  >
                    {item.tag}
                  </Text>
                </View>
              )}

              {selectedId === item.id && (
                <Ionicons name="checkmark" size={20} color="#FF8A00" />
              )}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Add Address Button */}
      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addText}>Add Address</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FCFC",
    margin: 5,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 15,
    justifyContent: "space-between",
    backgroundColor: "#B9E9E7",
  },
  headerText: {
    fontSize: 16,
    fontWeight: "600",
    color: "black",
  },
  scrollContainer: {
    paddingTop: 80,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 6,
    padding: 12,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#EAEAEA",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
  },
  phone: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  address: {
    fontSize: 13,
    color: "#555",
    lineHeight: 18,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  addButton: {
    backgroundColor: "#FF8A00",
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    margin: 15,
    borderRadius: 6,
  },
  addText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default ChangeAddress;
