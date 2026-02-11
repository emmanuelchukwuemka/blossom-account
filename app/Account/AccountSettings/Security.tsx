import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import BackButton from "../../../components/handleGoBack";

const Security: React.FC = () => {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(false);

  const toggleTwoFactor = () => {
    setTwoFactorEnabled(!twoFactorEnabled);
    // TODO: Call API to update two-factor authentication setting
  };

  const toggleBiometric = () => {
    setBiometricEnabled(!biometricEnabled);
    // TODO: Call API to update biometric authentication setting
  };

  const handleLogoutAllDevices = () => {
    Alert.alert(
      "Logout All Devices",
      "Are you sure you want to logout from all devices?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          onPress: () => {
            // TODO: Call API to logout from all devices
            console.log("Logging out from all devices");
          },
        },
      ]
    );
  };

  const handleChangePassword = () => {
    // TODO: Navigate to change password screen
    console.log("Navigate to change password");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.headerTitle}>Security</Text>
      </View>

      {/* Security Options */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Authentication</Text>
        
        {/* Two-Factor Authentication */}
        <TouchableOpacity style={styles.settingItem} onPress={toggleTwoFactor}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="shield-check" 
              size={24} 
              color="#10B981" 
            />
            <View>
              <Text style={styles.settingName}>Two-Factor Authentication</Text>
              <Text style={styles.settingDescription}>
                Add an extra layer of security to your account
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            twoFactorEnabled ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              twoFactorEnabled ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>

        {/* Biometric Authentication */}
        <TouchableOpacity style={styles.settingItem} onPress={toggleBiometric}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="fingerprint" 
              size={24} 
              color="#3B82F6" 
            />
            <View>
              <Text style={styles.settingName}>Biometric Authentication</Text>
              <Text style={styles.settingDescription}>
                Use fingerprint or face recognition to login
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            biometricEnabled ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              biometricEnabled ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>
      </View>

      {/* Security Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Security Actions</Text>
        
        {/* Change Password */}
        <TouchableOpacity style={styles.actionItem} onPress={handleChangePassword}>
          <MaterialCommunityIcons name="lock" size={24} color="#6366F1" />
          <Text style={styles.actionText}>Change Password</Text>
        </TouchableOpacity>

        {/* Logout All Devices */}
        <TouchableOpacity style={styles.actionItem} onPress={handleLogoutAllDevices}>
          <MaterialCommunityIcons name="logout" size={24} color="#EF4444" />
          <Text style={[styles.actionText, { color: "#EF4444" }]}>Logout All Devices</Text>
        </TouchableOpacity>
      </View>

      {/* Security Tips */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Security Tips</Text>
        <View style={styles.tipBox}>
          <Text style={styles.tipText}>• Use a strong, unique password</Text>
          <Text style={styles.tipText}>• Enable two-factor authentication</Text>
          <Text style={styles.tipText}>• Don't share your login credentials</Text>
          <Text style={styles.tipText}>• Regularly review your login activity</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Security;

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
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 10,
    color: "#111827",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginLeft: 12,
  },
  settingDescription: {
    fontSize: 12,
    color: "#6B7280",
    marginLeft: 12,
    marginTop: 2,
  },
  toggleSwitch: {
    width: 44,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    paddingHorizontal: 2,
  },
  toggleOn: {
    backgroundColor: "#10B981",
  },
  toggleOff: {
    backgroundColor: "#E5E7EB",
  },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
  },
  thumbOn: {
    alignSelf: "flex-end",
  },
  thumbOff: {
    alignSelf: "flex-start",
  },
  actionItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  actionText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginLeft: 12,
  },
  tipBox: {
    backgroundColor: "#F0F9FF",
    padding: 16,
    borderRadius: 12,
  },
  tipText: {
    fontSize: 14,
    color: "#0369A1",
    marginBottom: 6,
  },
});
