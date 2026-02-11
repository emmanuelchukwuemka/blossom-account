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

const Privacy: React.FC = () => {
  const [profileVisible, setProfileVisible] = useState(true);
  const [emailVisible, setEmailVisible] = useState(false);
  const [phoneNumberVisible, setPhoneNumberVisible] = useState(true);
  const [locationTracking, setLocationTracking] = useState(false);
  const [personalizedAds, setPersonalizedAds] = useState(true);

  const toggleProfileVisibility = () => {
    setProfileVisible(!profileVisible);
    // TODO: Call API to update profile visibility setting
  };

  const toggleEmailVisibility = () => {
    setEmailVisible(!emailVisible);
    // TODO: Call API to update email visibility setting
  };

  const togglePhoneNumberVisibility = () => {
    setPhoneNumberVisible(!phoneNumberVisible);
    // TODO: Call API to update phone number visibility setting
  };

  const toggleLocationTracking = () => {
    setLocationTracking(!locationTracking);
    // TODO: Call API to update location tracking setting
  };

  const togglePersonalizedAds = () => {
    setPersonalizedAds(!personalizedAds);
    // TODO: Call API to update personalized ads setting
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.headerTitle}>Privacy</Text>
      </View>

      {/* Profile Privacy */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile Privacy</Text>
        
        {/* Profile Visibility */}
        <TouchableOpacity style={styles.settingItem} onPress={toggleProfileVisibility}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="account" 
              size={24} 
              color="#6366F1" 
            />
            <View>
              <Text style={styles.settingName}>Profile Visibility</Text>
              <Text style={styles.settingDescription}>
                Control who can see your profile
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            profileVisible ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              profileVisible ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>

        {/* Email Visibility */}
        <TouchableOpacity style={styles.settingItem} onPress={toggleEmailVisibility}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="email" 
              size={24} 
              color="#10B981" 
            />
            <View>
              <Text style={styles.settingName}>Email Visibility</Text>
              <Text style={styles.settingDescription}>
                Control who can see your email address
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            emailVisible ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              emailVisible ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>

        {/* Phone Number Visibility */}
        <TouchableOpacity style={styles.settingItem} onPress={togglePhoneNumberVisibility}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="phone" 
              size={24} 
              color="#F59E0B" 
            />
            <View>
              <Text style={styles.settingName}>Phone Number Visibility</Text>
              <Text style={styles.settingDescription}>
                Control who can see your phone number
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            phoneNumberVisible ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              phoneNumberVisible ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>
      </View>

      {/* Data & Tracking */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data & Tracking</Text>
        
        {/* Location Tracking */}
        <TouchableOpacity style={styles.settingItem} onPress={toggleLocationTracking}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="map-marker" 
              size={24} 
              color="#EF4444" 
            />
            <View>
              <Text style={styles.settingName}>Location Tracking</Text>
              <Text style={styles.settingDescription}>
                Allow app to access your location
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            locationTracking ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              locationTracking ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>

        {/* Personalized Ads */}
        <TouchableOpacity style={styles.settingItem} onPress={togglePersonalizedAds}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="advertisements" 
              size={24} 
              color="#8B5CF6" 
            />
            <View>
              <Text style={styles.settingName}>Personalized Ads</Text>
              <Text style={styles.settingDescription}>
                Show personalized advertisements based on your activity
              </Text>
            </View>
          </View>
          <View style={[
            styles.toggleSwitch,
            personalizedAds ? styles.toggleOn : styles.toggleOff
          ]}>
            <View style={[
              styles.toggleThumb,
              personalizedAds ? styles.thumbOn : styles.thumbOff
            ]} />
          </View>
        </TouchableOpacity>
      </View>

      {/* Privacy Policy */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy Policy</Text>
        <TouchableOpacity style={styles.policyItem}>
          <MaterialCommunityIcons name="file-document" size={24} color="#6B7280" />
          <Text style={styles.policyText}>View Privacy Policy</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.policyItem}>
          <MaterialCommunityIcons name="shield-check" size={24} color="#6B7280" />
          <Text style={styles.policyText}>Data Protection</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Privacy;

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
  policyItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  policyText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginLeft: 12,
  },
});