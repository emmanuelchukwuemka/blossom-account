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
import { BloomzonReels } from "../types/reels.types";
import { bloomzonSellerAppApi } from "bloomzonlive/configs/sellerAppApi";
import { safeParseObjectProps } from "bloomzonlive/logics/date";
import useUser from "bloomzonlive/hooks/useUser";

interface Props {
  showModal: boolean;
  reel:BloomzonReels
  setShowModal: (show: boolean) => void;
}

const MoreOptions: React.FC<Props> = ({ showModal, setShowModal,reel}) => {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'report' | 'block'>("home");
const {user,token}=useUser();

  const updateReel=async (moreOptions:Object)=>{
    try{
      if(!user?.id)return Alert.alert("Error","You must login to perform this action");
 const res = await bloomzonSellerAppApi.put(
        "/api/v1/reels/edit-reel/"+reel?.id,
        {moreOptions:{...safeParseObjectProps(moreOptions)},
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    }
    catch(err:any){
      console.log(err);
    }
  }

  const userIsNotInterested=async()=>{
    try{
      if(!reel)return
    setShowModal(false);
reel.moreOptions.notInterested=[...(reel.moreOptions.notInterested || []),{reason:"not interested",userId:user?.id.toString(),createdAt:new Date().toISOString()}]
await updateReel(reel.moreOptions)
Alert.alert("Success","Your report has been submitted")
    }
    catch(err:any){
      console.log(err);
      Alert.alert("Error","Something went wrong please try again")
    }
  }

  const reportWidthReason=async (report:string)=>{
    try{
       if(!reel)return
      //send to api 
reel.moreOptions.notInterested=[...(reel.moreOptions.notInterested || []),{reason:report,userId:user?.id.toString(),createdAt:new Date().toISOString()}]
await updateReel(reel.moreOptions)
Alert.alert("Success","Your report has been submitted");
    }
    catch(err:any){
      Alert.alert("Error","Something went wrong please try again")
    }
  }

  const handleBlock=async ()=>{
    try{
       if(!reel)return
      //send to api 
reel.moreOptions.blockedBy=[...(reel.moreOptions.blockedBy || []),user?.id.toString()]
await updateReel(reel.moreOptions)
Alert.alert("Success","Your report has been submitted");
    }
    catch(err:any){
      Alert.alert("Error","Something went wrong please try again")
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
       {currentScreen==="block" && <BlockSeller onBlock={()=>{
        handleBlock()
       }} onCancel={()=>{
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
