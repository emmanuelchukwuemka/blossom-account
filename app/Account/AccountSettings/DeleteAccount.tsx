import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Modal,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import BackButton from "../../../components/handleGoBack";

const DeleteAccount: React.FC = () => {
  const [confirmVisible, setConfirmVisible] = useState(false);

  const handleDeleteAccount = () => {
    setConfirmVisible(false);
    // 🔴 CALL DELETE ACCOUNT API HERE
    console.log("Account deletion confirmed");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.headerTitle}>Delete Account</Text>
      </View>

      {/* Warning Icon */}
      <View style={styles.iconWrap}>
        <MaterialCommunityIcons
          name="alert-circle-outline"
          size={70}
          color="#DC2626"
        />
      </View>

      {/* Title */}
      <Text style={styles.title}>Delete your account?</Text>

      {/* Description */}
      <Text style={styles.description}>
        Deleting your Bloomzon account is permanent. You will lose access to
        your profile, orders, saved items, and all associated data.
      </Text>

      {/* Consequences */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>• Your account cannot be recovered</Text>
        <Text style={styles.infoText}>• All data will be permanently erased</Text>
        <Text style={styles.infoText}>• Active subscriptions will be cancelled</Text>
      </View>

      {/* Delete Button */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => setConfirmVisible(true)}
      >
        <Text style={styles.deleteText}>Delete My Account</Text>
      </TouchableOpacity>

      {/* Cancel */}
      <TouchableOpacity>
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>

      {/* Confirmation Modal */}
      <Modal transparent visible={confirmVisible} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <MaterialCommunityIcons
              name="alert"
              size={50}
              color="#DC2626"
            />

            <Text style={styles.modalTitle}>
              Are you absolutely sure?
            </Text>

            <Text style={styles.modalText}>
              This action cannot be undone.
            </Text>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => setConfirmVisible(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalDelete}
                onPress={handleDeleteAccount}
              >
                <Text style={styles.modalDeleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default DeleteAccount;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 10,
    color: "#111827",
  },
  iconWrap: {
    alignItems: "center",
    marginTop: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 20,
    color: "#111827",
  },
  description: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 12,
    lineHeight: 20,
  },
  infoBox: {
    backgroundColor: "#FEF2F2",
    padding: 16,
    borderRadius: 12,
    marginTop: 24,
  },
  infoText: {
    fontSize: 13,
    color: "#991B1B",
    marginBottom: 6,
  },
  deleteButton: {
    backgroundColor: "#DC2626",
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
  },
  deleteText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  cancelText: {
    textAlign: "center",
    marginTop: 16,
    fontSize: 14,
    color: "#374151",
  },

  /* Modal */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCard: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 16,
    width: "85%",
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 12,
    color: "#111827",
  },
  modalText: {
    fontSize: 14,
    color: "#6B7280",
    marginVertical: 10,
  },
  modalActions: {
    flexDirection: "row",
    marginTop: 20,
  },
  modalCancel: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginRight: 10,
  },
  modalCancelText: {
    color: "#374151",
    fontSize: 14,
  },
  modalDelete: {
    backgroundColor: "#DC2626",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  modalDeleteText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
