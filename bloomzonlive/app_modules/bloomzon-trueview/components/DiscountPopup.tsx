import React from "react";
import { Modal, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

const DiscountPopup = ({ visible, onClose, onContinue }:{
  visible: boolean;
  onClose: () => void;
  onContinue: () => void;
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Close button */}
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Ionicons name="close" size={22} color="#000" />
          </TouchableOpacity>

          {/* Icon */}
          <Ionicons name="pricetag" size={36} color="#FF9800" />

          {/* Text */}
          <Text style={styles.title}>Don't miss your discounts!</Text>
          <Text style={styles.subtitle}>
            You can enjoy ₦6,000 on this order! Still want to quit?
          </Text>

          {/* Buttons */}
          <TouchableOpacity style={styles.continueBtn} onPress={onContinue}>
            <Text style={styles.continueText}>Continue to order</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quitBtn} onPress={onClose}>
            <Text style={styles.quitText}>Quit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 30,
    alignItems: "center",
  },
  closeBtn: {
    position: "absolute",
    top: 10,
    right: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13,
    color: "#555",
    marginTop: 8,
    textAlign: "center",
    marginBottom: 20,
  },
  continueBtn: {
    backgroundColor: "#FF9800",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 6,
    width: "100%",
    alignItems: "center",
    marginBottom: 10,
  },
  continueText: { color: "#fff", fontWeight: "600" },
  quitBtn: {
    borderWidth: 1,
    borderColor: "#FF9800",
    paddingVertical: 10,
    borderRadius: 6,
    width: "100%",
    alignItems: "center",
  },
  quitText: { color: "#FF9800", fontWeight: "600" },
});

export default DiscountPopup;
