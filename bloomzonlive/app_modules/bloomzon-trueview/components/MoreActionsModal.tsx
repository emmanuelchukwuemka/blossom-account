import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { Feather, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { TrueViewStream } from "../types/trueview.types";
import { router } from "expo-router";
import { Alert } from "react-native";

const MoreActionsModal = ({ visible, onClose,item }:{
  visible: boolean;
  onClose: () => void;
  item:TrueViewStream
}) => {

  const options = [
 
    {
      id: 3,
      label: "Report",
      icon:<Feather size={24} name="info"/>,
        onPress:()=>{
          if(!item)return Alert.alert("No item found!");
        router.push({pathname:"/bloomzon-trueview/report",params:{data:JSON.stringify(item)}});
      }

    },
    {
      id: 4,
      label: "Faqs",
      icon: <Feather size={24} name="list"/>,
      onPress:()=>{
router.push("/bloomzon-trueview/faqs");
      }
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
                  item.onPress();
                  onClose();
                }}
              >
                <View style={styles.iconWrapper}>
                  {item.icon}
                  
                </View>
                <Text>{item?.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{height:50}}></View>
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
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
   
  }
});

export default MoreActionsModal;
