import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors } from "../../../../constants/Colors";

export interface CustomDropdownProps {
  name: string;
  dropdownList: {
    name: string;
    selected?:boolean,
    click: () => void;
  }[];
  style?: any;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({ name, dropdownList, style }) => {
  const [visible, setVisible] = useState(false);
  const buttonRef = useRef<any | null>(null);

  const toggleMenu = () => setVisible((prev) => !prev);
  const closeMenu = () => setVisible(false);

  return (
    <View style={[styles.container, style]}>
      {/* Button to Open Dropdown */}
      <TouchableOpacity
        ref={buttonRef}
        style={styles.button}
        onPress={toggleMenu}
        activeOpacity={0.7}
      >
        <Text style={styles.buttonText}>{name}</Text>
        <Feather size={16} name={visible ? "chevron-up" : "chevron-down"} />
      </TouchableOpacity>

      {/* Dropdown Modal */}
      {visible && (
        <Modal transparent animationType="fade" onRequestClose={closeMenu}>
          <TouchableOpacity style={styles.overlay} onPress={closeMenu} activeOpacity={1}>
            <View style={styles.dropdown}>
              <FlatList
                data={dropdownList}
                keyExtractor={(item, index) => index.toString()+""+Date.now()}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[styles.dropdownItem,item.selected?{
backgroundColor:Colors.lighterGray,
borderLeftColor:Colors.yellow,
borderLeftWidth:5,
flexDirection:"row",
display:'flex',
alignItems:'center',
justifyContent:"space-between",

                    }:{}]}
                    onPress={() => {
                      item.click();
                      closeMenu();
                    }}
                  >
                    <Text style={styles.dropdownText}>{item.name}</Text>
                   {item.selected && <Feather size={16} color={Colors.yellow} name="check-circle"/>}
                  </TouchableOpacity>
                )}
              />
            </View>
          </TouchableOpacity>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: "flex-start",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#d3d3d3",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "white",
  },
  buttonText: {
    fontSize: 16,
    color: "#333",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  dropdown: {
    backgroundColor: "white",
    width: Dimensions.get("window").width * 0.8,
    borderRadius: 10,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  dropdownText: {
    fontSize: 16,
    color: "#333",
  },
});

export default CustomDropdown;
