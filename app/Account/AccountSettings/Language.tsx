import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import BackButton from "../../../components/handleGoBack";

interface Language {
  id: string;
  name: string;
  code: string;
  flag: string;
}

const Language: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  
  const languages: Language[] = [
    { id: "1", name: "English", code: "en", flag: "🇺🇸" },
    { id: "2", name: "Español", code: "es", flag: "🇪🇸" },
    { id: "3", name: "Français", code: "fr", flag: "🇫🇷" },
    { id: "4", name: "Deutsch", code: "de", flag: "🇩🇪" },
    { id: "5", name: "中文", code: "zh", flag: "🇨🇳" },
    { id: "6", name: "日本語", code: "ja", flag: "🇯🇵" },
    { id: "7", name: "한국어", code: "ko", flag: "🇰🇷" },
    { id: "8", name: "Português", code: "pt", flag: "🇵🇹" },
    { id: "9", name: "Italiano", code: "it", flag: "🇮🇹" },
    { id: "10", name: "Русский", code: "ru", flag: "🇷🇺" },
  ];

  const handleLanguageSelect = (languageCode: string) => {
    setSelectedLanguage(languageCode);
    // TODO: Call API to update language setting
  };

  const renderLanguageItem = ({ item }: { item: Language }) => (
    <TouchableOpacity
      style={[
        styles.languageItem,
        selectedLanguage === item.code && styles.languageItemSelected
      ]}
      onPress={() => handleLanguageSelect(item.code)}
    >
      <View style={styles.languageLeft}>
        <Text style={styles.languageFlag}>{item.flag}</Text>
        <View>
          <Text style={[
            styles.languageName,
            selectedLanguage === item.code && styles.languageNameSelected
          ]}>
            {item.name}
          </Text>
          <Text style={styles.languageCode}>
            {item.code.toUpperCase()}
          </Text>
        </View>
      </View>
      {selectedLanguage === item.code && (
        <MaterialCommunityIcons name="check" size={24} color="#6366F1" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.headerTitle}>Language</Text>
      </View>

      {/* Current Language */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Language</Text>
        <View style={styles.currentLanguage}>
          <Text style={styles.currentLanguageText}>
            {languages.find(lang => lang.code === selectedLanguage)?.name || "English"}
          </Text>
          <Text style={styles.currentLanguageCode}>
            {selectedLanguage.toUpperCase()}
          </Text>
        </View>
      </View>

      {/* Language List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Language</Text>
        <FlatList
          data={languages}
          keyExtractor={(item) => item.id}
          renderItem={renderLanguageItem}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Language Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Language Settings</Text>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            • Changes will apply to the entire app
          </Text>
          <Text style={styles.infoText}>
            • Some content may not be available in all languages
          </Text>
          <Text style={styles.infoText}>
            • You can change this setting anytime
          </Text>
        </View>
      </View>

      {/* Reset */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.actionItem}>
          <MaterialCommunityIcons name="restore" size={24} color="#6B7280" />
          <Text style={styles.actionText}>Reset to Default (English)</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Language;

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
  currentLanguage: {
    backgroundColor: "#F3F4F6",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  currentLanguageText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  currentLanguageCode: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
  },
  languageItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  languageItemSelected: {
    backgroundColor: "#F3F4F6",
    borderWidth: 2,
    borderColor: "#6366F1",
  },
  languageLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  languageFlag: {
    fontSize: 24,
    marginRight: 12,
  },
  languageName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  languageNameSelected: {
    color: "#6366F1",
  },
  languageCode: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  infoBox: {
    backgroundColor: "#F0F9FF",
    padding: 16,
    borderRadius: 12,
  },
  infoText: {
    fontSize: 14,
    color: "#0369A1",
    marginBottom: 6,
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