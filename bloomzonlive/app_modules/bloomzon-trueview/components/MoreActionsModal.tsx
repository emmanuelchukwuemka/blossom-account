import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

const MoreActionsModal = ({ visible, onClose }:{
  visible: boolean;
  onClose: () => void;
}) => {

  const options = [
    {
      id: 1,
      label: "Call us",
      icon: require("../assets/icons/reviews.png"),
    },
    {
      id: 2,
      label: "Chat us",
      icon: require("../assets/icons/comment.png"),
    },
    {
      id: 3,
      label: "Email us",
      icon: require("../assets/icons/report.png"),
    },
    {
      id: 4,
      label: "Schedule call",
      icon: require("../assets/icons/faq.png"),
    },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>More actions</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Options */}
          <View style={styles.optionsRow}>
            {options.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.optionContainer}
                onPress={() => {
                  onClose();
                }}
              >
                <View style={styles.iconWrapper}>
                  <Image source={item.icon} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  close: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
  },
  optionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  optionContainer: {
    alignItems: "center",
    flex: 1,
  },
  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 38,
  }
});

export default MoreActionsModal;
