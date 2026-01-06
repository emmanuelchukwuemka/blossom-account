import React, { useCallback, useState } from "react";
import {
  View,
  Modal,
  StyleSheet,
  Text,
  Alert,
} from "react-native";
import BottomOptionsSheet from "./BottomOptionsSheet";
import ReportReasonSheet from "./reportReasons";
import BottomNavHeading from "../../../utils/bottomNavHeading2";

import BlockSeller from "./BlockSeller";
import { useFocusEffect } from "expo-router";

interface Props {
  showModal: boolean;
  setShowModal: (show: boolean) => void;
}

const MoreOptions: React.FC<Props> = ({ showModal, setShowModal }) => {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'report' | 'block'>("home");


  const userIsNotInterested=async()=>{
    try{
    setShowModal(false);
  
Alert.alert("Success","Your report has been submitted")
    }
    catch(err:any){
console.log(err);
    }
  }

  const reportWidthReason=async (report:string)=>{
    try{
      //send to api 
      console.log(report);
Alert.alert("Success","Your report has been submitted")
    }
    catch(Err:any){
      console.log(Err);
    }
  }


  useFocusEffect(useCallback(()=>{
    return ()=>{
      setCurrentScreen('home');
    }
  },[]))
  return (
    <Modal animationType="slide" transparent visible={showModal}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <BottomNavHeading onClose={()=>{
            setShowModal(false);
            setCurrentScreen('home');


          }}/>
       {currentScreen == "home" && <BottomOptionsSheet onSelect={(label) =>{
        switch(label){
          case 'Not interested':
          userIsNotInterested()
            break;
          case "Report":
            setCurrentScreen('report');
            break;
          case 'Block this creator':
            setCurrentScreen('block');
          break;

        }
       }} />}
       {currentScreen==="report" && <ReportReasonSheet onSelect={(reason) => {
        reportWidthReason(reason);
       }} />}
       {currentScreen==="block" && <BlockSeller onCancel={()=>{
        setCurrentScreen('home');
       }}/>}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  modalContainer: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    height: 100,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 8,
    textAlignVertical: "top",
  },
  error: {
    color: "red",
    marginTop: 6,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  button: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 6,
    marginHorizontal: 4,
  },
});

export default MoreOptions;
