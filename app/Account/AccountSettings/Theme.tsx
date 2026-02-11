import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Switch,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import BackButton from "../../../components/handleGoBack";

const Theme: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState("Medium");
  const [highContrast, setHighContrast] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    // TODO: Call API to update dark mode setting
  };

  const toggleHighContrast = () => {
    setHighContrast(!highContrast);
    // TODO: Call API to update high contrast setting
  };

  const handleFontSizeChange = (size: string) => {
    setFontSize(size);
    // TODO: Call API to update font size setting
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.headerTitle}>Theme</Text>
      </View>

      {/* Appearance */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Appearance</Text>
        
        {/* Dark Mode */}
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="theme-light-dark" 
              size={24} 
              color="#6366F1" 
            />
            <View>
              <Text style={styles.settingName}>Dark Mode</Text>
              <Text style={styles.settingDescription}>
                Switch between light and dark themes
              </Text>
            </View>
          </View>
          <Switch
            value={darkMode}
            onValueChange={toggleDarkMode}
            thumbColor={darkMode ? "#FFFFFF" : "#FFFFFF"}
            trackColor={{ false: "#E5E7EB", true: "#6366F1" }}
          />
        </View>

        {/* High Contrast */}
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <MaterialCommunityIcons 
              name="contrast" 
              size={24} 
              color="#F59E0B" 
            />
            <View>
              <Text style={styles.settingName}>High Contrast</Text>
              <Text style={styles.settingDescription}>
                Improve readability with high contrast colors
              </Text>
            </View>
          </View>
          <Switch
            value={highContrast}
            onValueChange={toggleHighContrast}
            thumbColor={highContrast ? "#FFFFFF" : "#FFFFFF"}
            trackColor={{ false: "#E5E7EB", true: "#F59E0B" }}
          />
        </View>
      </View>

      {/* Font Size */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Font Size</Text>
        
        {/* Small */}
        <TouchableOpacity 
          style={[
            styles.fontSizeItem,
            fontSize === "Small" && styles.fontSizeSelected
          ]}
          onPress={() => handleFontSizeChange("Small")}
        >
          <Text style={[
            styles.fontSizeText,
            fontSize === "Small" && styles.fontSizeTextSelected
          ]}>
            Small
          </Text>
          <Text style={styles.fontSizeDescription}>
            Compact text for more content
          </Text>
        </TouchableOpacity>

        {/* Medium */}
        <TouchableOpacity 
          style={[
            styles.fontSizeItem,
            fontSize === "Medium" && styles.fontSizeSelected
          ]}
          onPress={() => handleFontSizeChange("Medium")}
        >
          <Text style={[
            styles.fontSizeText,
            fontSize === "Medium" && styles.fontSizeTextSelected
          ]}>
            Medium
          </Text>
          <Text style={styles.fontSizeDescription}>
            Standard text size
          </Text>
        </TouchableOpacity>

        {/* Large */}
        <TouchableOpacity 
          style={[
            styles.fontSizeItem,
            fontSize === "Large" && styles.fontSizeSelected
          ]}
          onPress={() => handleFontSizeChange("Large")}
        >
          <Text style={[
            styles.fontSizeText,
            fontSize === "Large" && styles.fontSizeTextSelected
          ]}>
            Large
          </Text>
          <Text style={styles.fontSizeDescription}>
            Larger text for better readability
          </Text>
        </TouchableOpacity>
      </View>

      {/* Theme Preview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Theme Preview</Text>
        <View style={[
          styles.previewBox,
          darkMode && styles.previewBoxDark,
          highContrast && styles.previewBoxHighContrast
        ]}>
          <Text style={[
            styles.previewText,
            darkMode && styles.previewTextDark,
            highContrast && styles.previewTextHighContrast
          ]}>
            This is a preview of your selected theme settings.
          </Text>
          <Text style={[
            styles.previewTextSmall,
            darkMode && styles.previewTextDark,
            highContrast && styles.previewTextHighContrast
          ]}>
            Font size: {fontSize}
          </Text>
        </View>
      </View>

      {/* Reset */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Theme Options</Text>
        <TouchableOpacity style={styles.actionItem}>
          <MaterialCommunityIcons name="restore" size={24} color="#6B7280" />
          <Text style={styles.actionText}>Reset to Default</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionItem}>
          <MaterialCommunityIcons name="palette" size={24} color="#6B7280" />
          <Text style={styles.actionText}>Custom Colors</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Theme;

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
  fontSizeItem: {
    backgroundColor: "#F9FAFB",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  fontSizeSelected: {
    backgroundColor: "#F3F4F6",
    borderWidth: 2,
    borderColor: "#6366F1",
  },
  fontSizeText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  fontSizeTextSelected: {
    color: "#6366F1",
  },
  fontSizeDescription: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
  },
  previewBox: {
    backgroundColor: "#F3F4F6",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  previewBoxDark: {
    backgroundColor: "#1F2937",
    borderColor: "#374151",
  },
  previewBoxHighContrast: {
    backgroundColor: "#000000",
    borderColor: "#FFFFFF",
  },
  previewText: {
    fontSize: 16,
    color: "#111827",
    lineHeight: 24,
  },
  previewTextDark: {
    color: "#F9FAFB",
  },
  previewTextHighContrast: {
    color: "#FFFFFF",
  },
  previewTextSmall: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 8,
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