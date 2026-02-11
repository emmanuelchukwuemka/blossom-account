import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import BackButton from "../../../components/handleGoBack";

const Notifications: React.FC = () => {
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promotional, setPromotional] = useState(false);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [appUpdates, setAppUpdates] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);

  const toggleOrderUpdates = () => {
    setOrderUpdates(!orderUpdates);
    // TODO: Call API to update order updates setting
  };

  const togglePromotional = () => {
    setPromotional(!promotional);
    // TODO: Call API to update promotional notifications setting
  };

  const toggleSecurityAlerts = () => {
    setSecurityAlerts(!securityAlerts);
    // TODO: Call API to update security alerts setting
  };

  const toggleAppUpdates = () => {
    setAppUpdates(!appUpdates);
    // TODO: Call API to update app updates setting
  };

  const togglePushNotifications = () => {
    setPushNotifications(!pushNotifications);
    // TODO: Call API to update push notifications setting
  };

  const toggleEmailNotifications = () => {
    setEmailNotifications(!emailNotifications);
    // TODO: Call API to update email notifications setting
  };

  const toggleSmsNotifications = () => {
    setSmsNotifications(!smsNotifications);
    // TODO: Call API to update SMS notifications setting
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      {/* Order Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Notifications</Text>
        
        {/* Order Updates */}
        <TouchableOpacity style={styles.settingItem} onPress={toggleOrderUpdates}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="package-variant" 
              size={24} 
              color="#10B981" 
            />
            <View>
              <Text style={styles.settingName}>Order Updates</Text>
              <Text style={styles.settingDescription}>
                Receive updates about your orders
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            orderUpdates ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              orderUpdates ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>

        {/* Security Alerts */}
        <TouchableOpacity style={styles.settingItem} onPress={toggleSecurityAlerts}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="shield-alert" 
              size={24} 
              color="#EF4444" 
            />
            <View>
              <Text style={styles.settingName}>Security Alerts</Text>
              <Text style={styles.settingDescription}>
                Get notified about security events
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            securityAlerts ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              securityAlerts ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>
      </View>

      {/* Marketing Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Marketing Notifications</Text>
        
        {/* Promotional */}
        <TouchableOpacity style={styles.settingItem} onPress={togglePromotional}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="sale" 
              size={24} 
              color="#F59E0B" 
            />
            <View>
              <Text style={styles.settingName}>Promotional</Text>
              <Text style={styles.settingDescription}>
                Receive promotional offers and discounts
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            promotional ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              promotional ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>

        {/* App Updates */}
        <TouchableOpacity style={styles.settingItem} onPress={toggleAppUpdates}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="update" 
              size={24} 
              color="#6366F1" 
            />
            <View>
              <Text style={styles.settingName}>App Updates</Text>
              <Text style={styles.settingDescription}>
                Get notified about app updates and new features
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            appUpdates ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              appUpdates ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>
      </View>

      {/* Notification Channels */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notification Channels</Text>
        
        {/* Push Notifications */}
        <TouchableOpacity style={styles.settingItem} onPress={togglePushNotifications}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="bell-ring" 
              size={24} 
              color="#8B5CF6" 
            />
            <View>
              <Text style={styles.settingName}>Push Notifications</Text>
              <Text style={styles.settingDescription}>
                Receive push notifications on your device
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            pushNotifications ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              pushNotifications ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>

        {/* Email Notifications */}
        <TouchableOpacity style={styles.settingItem} onPress={toggleEmailNotifications}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="email" 
              size={24} 
              color="#10B981" 
            />
            <View>
              <Text style={styles.settingName}>Email Notifications</Text>
              <Text style={styles.settingDescription}>
                Receive notifications via email
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            emailNotifications ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              emailNotifications ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>

        {/* SMS Notifications */}
        <TouchableOpacity style={styles.settingItem} onPress={toggleSmsNotifications}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="message-text" 
              size={24} 
              color="#F59E0B" 
            />
            <View>
              <Text style={styles.settingName}>SMS Notifications</Text>
              <Text style={styles.settingDescription}>
                Receive notifications via SMS
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            smsNotifications ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              smsNotifications ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>
      </View>

      {/* Notification Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notification Settings</Text>
        <TouchableOpacity style={styles.actionItem}>
          <MaterialCommunityIcons name="clock" size={24} color="#6B7280" />
          <Text style={styles.actionText}>Do Not Disturb Hours</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionItem}>
          <MaterialCommunityIcons name="volume-high" size={24} color="#6B7280" />
          <Text style={styles.actionText}>Sound Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionItem}>
          <MaterialCommunityIcons name="brightness-6" size={24} color="#6B7280" />
          <Text style={styles.actionText}>Vibration Settings</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Notifications;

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
});
