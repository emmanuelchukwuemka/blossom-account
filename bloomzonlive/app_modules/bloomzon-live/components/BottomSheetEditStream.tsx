import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  FlatList,
  Image,
  StyleSheet,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons, AntDesign } from "@expo/vector-icons";
import { Colors } from "../../../constants/Colors";

const categories = ["Gaming", "Education", "Music", "Sports", "News", "Other"];

interface Props {
  open: boolean;
  onClose: () => void;
  updateItem: (updated: {
    title: string;
    category: string;
    description: string;
    thumbnail: string | null;
  }) => void;
  item: {
    title: string;
    category: string;
    description: string;
    thumbnail: string | null;
  };
}

const BottomSheetEditStream: React.FC<Props> = ({ open, onClose, updateItem, item }) => {
  
  const [streamTitle, setStreamTitle] = useState(item?.title || "");
  const [selectedCategory, setSelectedCategory] = useState(item?.category || "");
  const [description, setDescription] = useState(item?.description || "");
  const [thumbnail, setThumbnail] = useState<string | null>(item?.thumbnail || null);
  const [isCategoryModal, setCategoryModal] = useState(false);

  // Reset when modal opens
  useEffect(() => {
    if (open) {
      setStreamTitle(item?.title || "");
      setSelectedCategory(item?.category || "");
      setDescription(item?.description || "");
      setThumbnail(item?.thumbnail || null);
    }
  }, [open, item]);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });

    if (!result.canceled) {
      setThumbnail(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    updateItem({
      title: streamTitle,
      category: selectedCategory,
      description,
      thumbnail,
    });
    onClose();
  };

  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          {/* Header */}
          <View style={styles.sheetHeader}>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>Edit Stream</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close-outline" size={26} />
            </TouchableOpacity>
          </View>

          {/* Title */}
          <Text style={styles.label}>Title</Text>
          <TextInput
            style={styles.input}
            value={streamTitle}
            onChangeText={setStreamTitle}
            placeholder="Enter stream title"
          />

          {/* Category */}
          <Text style={styles.label}>Category</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setCategoryModal(true)}
          >
            <Text style={[styles.dropdownText, !selectedCategory && { color: "#999" }]}>
              {selectedCategory || "Select Category"}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#999" />
          </TouchableOpacity>

          {/* Description */}
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Enter description"
            multiline
          />

          {/* Thumbnail */}
          <Text style={styles.label}>Thumbnail</Text>
          <TouchableOpacity style={styles.uploadBox} onPress={pickImage}>
            {thumbnail ? (
              <Image source={{ uri: thumbnail }} style={styles.thumbnail} />
            ) : (
              <View style={styles.rowUpload}>
                <Ionicons name="cloud-upload-outline" size={28} color={'#0a243dfb'} />
                <Text style={styles.uploadText}>Upload</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Save button */}
          <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>

        {/* Category selection modal */}
        <Modal visible={isCategoryModal} transparent animationType="fade">
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={{ fontWeight: "bold", fontSize: 16 }}>Select Category</Text>
                <TouchableOpacity onPress={() => setCategoryModal(false)}>
                  <Ionicons name="close-outline" size={22} />
                </TouchableOpacity>
              </View>
              <FlatList
                data={categories}
                keyExtractor={(cat) => cat}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.modalItem}
                    onPress={() => {
                      setSelectedCategory(item);
                      setCategoryModal(false);
                    }}
                  >
                    <Text style={styles.modalText}>{item}</Text>
                    <AntDesign name="right" size={14} />
                  </TouchableOpacity>
                )}
              />
            </View>
          </View>
        </Modal>
      </View>
    </Modal>
  );
};

export default BottomSheetEditStream

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  sheet: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  sheetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  label: { fontSize: 14, fontWeight: "bold", marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  textarea: { height: 80, textAlignVertical: "top" },
  dropdown: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  dropdownText: { fontSize: 14 },
  uploadBox: {
    height: 120,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    borderStyle: "dashed",
  },
  rowUpload: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  uploadText: { fontSize: 14, color: Colors.secondary },
  thumbnail: { width: "100%", height: "100%", borderRadius: 8 },
  button: {
    backgroundColor: "#f90",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: { backgroundColor: "#fff", borderRadius: 8, width: "80%" },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  modalItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  modalText: { fontSize: 15 },
});
