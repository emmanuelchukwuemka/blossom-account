import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { Divider } from "react-native-elements";
import { height } from "bloomzonlive/glob/style";

const CreatePostPicker:React.FC<{
  onTakePhoto: () => void;
  onSelectMedia: () => void;
  onChooseImageFile:()=>void
}> = ({
  onTakePhoto,
  onSelectMedia,
  onChooseImageFile
}) => {
  const [visible, setVisible] = useState(false);

  const close = () => setVisible(false);

  return (
    <>
      {/* Create Post Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => setVisible(true)}
      >
        <Text style={styles.buttonText}>Create post</Text>
      </TouchableOpacity>

      {/* Dropdown Modal */}
      <Modal
        transparent
        animationType="fade"
        visible={visible}
        onRequestClose={close}
      >
        {/* overlay */}
        <Pressable style={styles.overlay} onPress={close} />

        {/* dropdown card */}
        <View style={styles.sheet}>
          <Option
            icon={<Ionicons name="images-outline" size={20} />}
            label="Photo Library"
            onPress={() => {
              close();
              onSelectMedia();
            }}
          />

          <Divider />

          <Option
            icon={<Ionicons name="camera-outline" size={20} />}
            label="Take Photo"
            onPress={() => {
              close();
         onTakePhoto();
            }}
          />

          <Divider />

          <Option
            icon={<Feather name="file" size={20} />}
            label="Choose File"
            onPress={() => {
              close();
          onChooseImageFile();
            }}
          />
        </View>
      </Modal>
    </>
  );
};

const Option = ({ icon, label, onPress }: any) => (
  <TouchableOpacity style={styles.option} onPress={onPress}>
    <View style={styles.iconWrap}>{icon}</View>
    <Text style={styles.optionText}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    width: "100%",
    backgroundColor: "#FF7A00",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
  },

  sheet: {
    position: "absolute",
    bottom: height/6,
    left: 20,
    right: 20,
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingVertical: 6,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,

  },

  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
  },

  iconWrap: {
    width: 28,
    alignItems: "center",
  },

  optionText: {
    fontSize: 15,
    marginLeft: 8,
    color: "#222",
  },

  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginLeft: 44,
  },
});


export default CreatePostPicker;
