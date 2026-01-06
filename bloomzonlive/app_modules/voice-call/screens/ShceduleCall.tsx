import React, { useState } from "react";
import {
  View,
  Text,
  Button,
  Platform,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import Header from "../../../utils/Header";
import useNavHeight from "../../../hooks/useNavHeight";
import { Colors } from "../../../constants/Colors";
import * as  SECURE_STORE from "expo-secure-store";
import { useLocalSearchParams } from "expo-router";
import { parse } from "bloomzonlive/logics/date";
import { router } from "expo-router";

interface RouteParams {
  receiverName: string;
  receiverProfile: string; // URL or local path
}

const ScheduleCall = () => {
  const [date, setDate] = useState(SECURE_STORE.getItem("scheduledDate") ? new Date(SECURE_STORE.getItem("scheduledDate") as string) : new Date());
  const [show, setShow] = useState(false);
  const params=useLocalSearchParams();
  console.log(params.call_data);
  const {receiverName, receiverProfilePicture} = parse(parse(params).call_data) as any;

  const onChange = (_: any, selectedDate?: Date) => {
    if (Platform.OS === "android") setShow(false); // close after selection on Android
    if (selectedDate) setDate(selectedDate);
  };

  const saveSchedule = () => {
    console.log("📅 Call scheduled for:", date.toISOString());
    console.log("👤 Receiver:", receiverName);
    // navigation.goBack();
    router.back();

    SECURE_STORE.setItem("scheduledDate",date.toISOString())
    // TODO: send {receiverName, receiverProfile, date} to backend
  };
const h=useNavHeight();
  return (
    <>
    <View style={{backgroundColor:"white",height:h}}/>
      <Header title="Schedule Call"/>
    
    <View style={styles.container}>
      {/* Receiver Info */}
      <View style={styles.profileContainer}>
        <Image source={{ uri: receiverProfilePicture}} style={styles.avatar} />
        <Text style={styles.name}>{receiverName}</Text>
      </View>

      <Text style={styles.title}>Schedule a call</Text>

      {date && <Text style={styles.label}>Selected Time: {date.toLocaleString()}</Text>}

      {/* Button to open picker */}
      <TouchableOpacity style={{opacity: show ? 0.5 : 1}} onPress={() => setShow(true)}>
        <View style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Pick Date & Time</Text>
        </View>
      </TouchableOpacity>

      {/* ANDROID → inline */}
      {show && Platform.OS === "android" && (
        <DateTimePicker
          value={date}
          mode="datetime"
          is24Hour={true}
          display="default"
          onChange={onChange}
        />
      )}

      {/* iOS → modal */}
      {Platform.OS === "ios" && (
        <Modal visible={show} transparent animationType="slide">
          <View style={styles.modalBackground}>
            <View style={styles.modalContent}>
              <DateTimePicker
                value={date}
                mode="datetime"
                display="spinner"
                onChange={onChange}
                style={{ flex: 1 }}
              />
              <TouchableOpacity
                style={styles.doneButton}
                onPress={() => setShow(false)}
              >
                <Text style={styles.doneText}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}



    </View>
    <View style={{padding:10,position:"absolute",bottom:10,width:"100%"}}>


      <TouchableOpacity style={{
    bottom: 10,
 padding:10,
 borderRadius: 10,
    backgroundColor: Colors.primary    ,
      }}  onPress={saveSchedule} ><Text style={{textAlign:"center",width:"100%",color:"white"}}>{"Save Call"}</Text></TouchableOpacity>
</View>
    </>

  );
};

export default ScheduleCall;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:"white",
    padding: 20,
    justifyContent: "center",
  },
  profileContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderColor:"#f0f1f8ff",
    borderWidth:5,
    marginBottom: 10,
    backgroundColor: "#ccc"
  },
  name: {
    fontSize: 20,
    fontWeight: "600",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    marginVertical: 10,
    textAlign: "center",
  },
  modalBackground: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: "40%",
  },
  doneButton: {
    alignItems: "center",
    padding: 15,
  },
  doneText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#007AFF",
  },
  secondaryButton:{
    padding:10,
    borderWidth:2,
    borderRadius:10,
    borderColor:Colors.primary
  },
  secondaryButtonText:{
    // color:"white"
    textAlign:"center",
    fontWeight:"bold",
    color:Colors.primary
  }
});
