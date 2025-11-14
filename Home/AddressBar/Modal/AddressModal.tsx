import React from "react";
import {
  View,
  StyleSheet,
  Text,
  Modal,
  Pressable,
  Platform,
  Dimensions,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { setModalVisible } from "../../../Redux/Stores/appSettings";
import AddressList from "../AddressList/AddressList";
import { EvilIcons } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

interface RootState {
  appState: {
    modalVisible: boolean;
    userCountry: string;
    // add other properties if needed
  };
}

const AddressModal = () => {
  const modalVisible = useSelector(
    (data: RootState) => data.appState.modalVisible
  );
  const userCountry = useSelector(
    (data: RootState) => data.appState.userCountry
  );
  const dispatch = useDispatch();

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {}}
    >
      <Pressable
        style={{ height: "60%", backgroundColor: "rgba(52, 52, 52, 0.8)" }}
        onPress={() => dispatch(setModalVisible(false))}
      ></Pressable>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalText}>Choose your locationX</Text>
          <Text style={styles.modalText2}>
            Delievery option and delivery speed may vary for different location
          </Text>
          <AddressList />
          <View style={styles.zipCodeContainer}>
            <View style={styles.zipIconContainer}>
              <EvilIcons
                name="location"
                size={20}
                color="rgba(65, 131, 215, 1)"
              />
            </View>
            <Text style={styles.modalText3}>
              Enter a {userCountry} zip code
            </Text>
          </View>
          <View style={styles.shipOutsideContainer}>
            <View style={styles.shipOutsideIconContainer}>
              <Ionicons
                name="settings-outline"
                size={15}
                color="rgba(65, 131, 215, 1)"
              />
            </View>
            <Text style={styles.modalText4}>
              Ship outside the {userCountry}
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalView: {
    margin: 10,
    backgroundColor: "white",
    borderRadius: 1,
    width: "100%",
    height: "100%",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginTop: Platform.OS === "ios" ? windowWidth * 0.04 : windowWidth * 0.04,
    marginLeft: Platform.OS === "ios" ? windowWidth * 0.01 : windowWidth * 0.01,
    fontWeight: "700",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.04 : windowWidth * 0.04,
  },
  modalText2: {
    marginTop: Platform.OS === "ios" ? windowWidth * 0.02 : windowWidth * 0.02,
    marginLeft: Platform.OS === "ios" ? windowWidth * 0.01 : windowWidth * 0.01,
    width: Platform.OS === "ios" ? windowWidth * 0.72 : windowWidth * 0.72,
    fontWeight: "300",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.035 : windowWidth * 0.035,
    marginBottom:
      Platform.OS === "ios" ? windowWidth * 0.02 : windowWidth * 0.02,
  },
  modalText3: {
    marginLeft: Platform.OS === "ios" ? windowWidth * 0.01 : windowWidth * 0.01,
    width: Platform.OS === "ios" ? windowWidth * 0.72 : windowWidth * 0.72,
    fontWeight: "300",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.035 : windowWidth * 0.035,
    marginBottom:
      Platform.OS === "ios" ? windowWidth * 0.02 : windowWidth * 0.02,
    color: "rgba(65, 131, 215, 1)",
  },
  modalText4: {
    marginLeft: Platform.OS === "ios" ? windowWidth * 0.01 : windowWidth * 0.01,
    width: Platform.OS === "ios" ? windowWidth * 0.72 : windowWidth * 0.72,
    fontWeight: "300",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.035 : windowWidth * 0.035,
    marginBottom:
      Platform.OS === "ios" ? windowWidth * 0.02 : windowWidth * 0.02,
    color: "rgba(65, 131, 215, 1)",
  },
  container: {
    backgroundColor: "rgba(0, 181, 204,0.18)",
    height: Platform.OS === "ios" ? windowHeight * 0.04 : windowHeight * 0.04,
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    marginLeft: Platform.OS === "ios" ? windowWidth * 0.04 : windowWidth * 0.05,
    marginRight:
      Platform.OS === "ios" ? windowWidth * 0.01 : windowWidth * 0.01,
  },
  zipCodeContainer: {
    flexDirection: "row",
  },
  shipOutsideContainer: {
    flexDirection: "row",
  },
  zipIconContainer: {
    marginLeft: Platform.OS === "ios" ? windowWidth * 0.03 : windowWidth * 0.03,
  },
  shipOutsideIconContainer: {
    marginLeft: Platform.OS === "ios" ? windowWidth * 0.03 : windowWidth * 0.03,
  },
});

export default AddressModal;
